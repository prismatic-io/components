import type { ActionContext } from "@prismatic-io/spectral";
import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  connection,
  JSON_HEADERS,
  notFoundError,
} from "../testHelpers";
import { calendarChangeEventsCreate } from "./calendarChangeEventsCreate";
import { calendarChangeEventsDelete } from "./calendarChangeEventsDelete";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const FLOW = "Flow 1";
const STATE_KEY = "abc123";
const SYNC_KEY = `${STATE_KEY}_syncToken`;
const LAST_LIST_KEY = `${STATE_KEY}_lastListExecutedAt`;
const WEBHOOK_URL = `https://hooks.example.com/trigger/${STATE_KEY}`;
const OLD_WATCH = {
  channelId: "channel-1",
  resourceId: "resource-1",
  expiration: "1000",
};
const eventsPath = `/calendar/v3/calendars/${CALENDAR_ID}/events`;
const params = { connection, calendarId: CALENDAR_ID };

const buildContext = (crossFlowState: Record<string, unknown>) =>
  ({
    flow: { name: FLOW },
    webhookUrls: { [FLOW]: WEBHOOK_URL },
    crossFlowState,
    logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() },
  }) as unknown as ActionContext;

const replyWatch = () => {
  const sent: { body?: Record<string, unknown> } = {};
  apiScope()
    .post(`${eventsPath}/watch`, (body) => {
      sent.body = body;
      return true;
    })
    .reply(
      200,
      { id: "channel-2", resourceId: "resource-2", expiration: "2000" },
      JSON_HEADERS
    );
  return sent;
};

describe("calendarChangeEventsCreate", () => {
  test("creates a seven-day watch on the flow's webhook URL and stores it with a sync token", async () => {
    const before = Date.now();
    const sent = replyWatch();
    apiScope()
      .get(eventsPath)
      .query(true)
      .reply(200, { items: [], nextSyncToken: "token-1" }, JSON_HEADERS);

    const crossFlowState: Record<string, unknown> = {};
    await calendarChangeEventsCreate(buildContext(crossFlowState), params);

    const sevenDays = 7 * 24 * 60 * 60 * 1000;
    expect(sent.body).toMatchObject({ type: "web_hook", address: WEBHOOK_URL });
    expect(Number(sent.body?.expiration)).toBeGreaterThanOrEqual(
      before + sevenDays
    );
    expect(Number(sent.body?.expiration)).toBeLessThanOrEqual(
      Date.now() + sevenDays
    );
    expect(crossFlowState[STATE_KEY]).toEqual({
      channelId: "channel-2",
      resourceId: "resource-2",
      expiration: "2000",
    });
    expect(crossFlowState[SYNC_KEY]).toBe("token-1");
    expect(typeof crossFlowState[LAST_LIST_KEY]).toBe("string");
  });

  test("stops the previous watch before creating the new one", async () => {
    const stop = apiScope()
      .post("/calendar/v3/channels/stop", {
        id: OLD_WATCH.channelId,
        resourceId: OLD_WATCH.resourceId,
      })
      .reply(204);
    replyWatch();
    apiScope()
      .get(eventsPath)
      .query(true)
      .reply(200, { items: [], nextSyncToken: "token-1" }, JSON_HEADERS);

    await calendarChangeEventsCreate(
      buildContext({ [STATE_KEY]: OLD_WATCH }),
      params
    );

    expect(stop.isDone()).toBe(true);
  });

  test("still creates the watch when stopping the previous one fails", async () => {
    apiScope()
      .post("/calendar/v3/channels/stop")
      .reply(404, notFoundError, JSON_HEADERS);
    replyWatch();
    apiScope()
      .get(eventsPath)
      .query(true)
      .reply(200, { items: [], nextSyncToken: "token-1" }, JSON_HEADERS);

    const crossFlowState: Record<string, unknown> = { [STATE_KEY]: OLD_WATCH };
    await calendarChangeEventsCreate(buildContext(crossFlowState), params);

    expect(crossFlowState[STATE_KEY]).toMatchObject({ channelId: "channel-2" });
  });

  test("fails when Google returns an incomplete watch", async () => {
    apiScope()
      .post(`${eventsPath}/watch`)
      .reply(200, { id: "channel-2" }, JSON_HEADERS);

    await expect(
      calendarChangeEventsCreate(buildContext({}), params)
    ).rejects.toThrow("Calendar watch creation returned incomplete data");
  });

  test("fails when the first listing returns no sync token", async () => {
    replyWatch();
    apiScope()
      .get(eventsPath)
      .query(true)
      .reply(200, { items: [] }, JSON_HEADERS);

    await expect(
      calendarChangeEventsCreate(buildContext({}), params)
    ).rejects.toThrow("No sync token found");
  });
});

describe("calendarChangeEventsDelete", () => {
  test("stops the stored watch and clears every key it wrote", async () => {
    const stop = apiScope()
      .post("/calendar/v3/channels/stop", {
        id: OLD_WATCH.channelId,
        resourceId: OLD_WATCH.resourceId,
      })
      .reply(204);

    const crossFlowState: Record<string, unknown> = {
      [STATE_KEY]: OLD_WATCH,
      [SYNC_KEY]: "token-1",
      [LAST_LIST_KEY]: "2026-01-01T00:00:00.000Z",
      unrelated: "kept",
    };
    await calendarChangeEventsDelete(buildContext(crossFlowState), params);

    expect(stop.isDone()).toBe(true);
    expect(crossFlowState).toEqual({ unrelated: "kept" });
  });

  test("clears state without calling the API when no watch is stored", async () => {
    const crossFlowState: Record<string, unknown> = { [SYNC_KEY]: "token-1" };

    await calendarChangeEventsDelete(buildContext(crossFlowState), params);

    expect(crossFlowState).toEqual({});
  });
});
