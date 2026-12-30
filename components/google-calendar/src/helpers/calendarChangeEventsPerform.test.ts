import type { ActionContext, TriggerPayload } from "@prismatic-io/spectral";
import { defaultTriggerPayload } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  calendarResource,
  connection,
  JSON_HEADERS,
} from "../testHelpers";
import { calendarChangeEventsPerform } from "./calendarChangeEventsPerform";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const FLOW = "Flow 1";
const STATE_KEY = "abc123";
const SYNC_KEY = `${STATE_KEY}_syncToken`;
const LAST_LIST_KEY = `${STATE_KEY}_lastListExecutedAt`;
const WATCH = {
  channelId: "channel-1",
  resourceId: "resource-1",
  expiration: "1767769837000",
};
const calendarPath = `/calendar/v3/calendars/${CALENDAR_ID}`;
const eventsPath = `${calendarPath}/events`;

const buildContext = (crossFlowState: Record<string, unknown>) =>
  ({
    flow: { name: FLOW },
    webhookUrls: { [FLOW]: `https://hooks.example.com/trigger/${STATE_KEY}` },
    crossFlowState,
    debug: { enabled: false },
    logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() },
  }) as unknown as ActionContext;

const buildPayload = (headers: Record<string, string>): TriggerPayload => ({
  ...defaultTriggerPayload(),
  headers,
});

const googleHeaders = (resourceState: string) => ({
  "X-Goog-Resource-State": resourceState,
  "X-Goog-Resource-ID": WATCH.resourceId,
  "X-Goog-Channel-ID": WATCH.channelId,
  "X-Goog-Changed": "content",
});

const run = (
  crossFlowState: Record<string, unknown>,
  headers: Record<string, string>
) =>
  calendarChangeEventsPerform(
    buildContext(crossFlowState),
    buildPayload(headers),
    { connection, calendarId: CALENDAR_ID }
  );

const bodyData = (result: { payload: TriggerPayload }) =>
  result.payload.body.data as Record<string, any>;

describe("calendarChangeEventsPerform", () => {
  test("tells the builder how to create the watch when none is stored", async () => {
    await expect(run({}, googleHeaders("exists"))).rejects.toThrow(
      /No Google Calendar watch is stored for this flow.*listening mode/
    );
  });

  test("rejects a call whose channel ID is not the stored watch's", async () => {
    await expect(
      run(
        { [STATE_KEY]: WATCH },
        { ...googleHeaders("exists"), "X-Goog-Channel-ID": "someone-else" }
      )
    ).rejects.toThrow(/Unauthorized webhook call/);
  });

  test("rejects a call whose resource ID is not the stored watch's", async () => {
    await expect(
      run(
        { [STATE_KEY]: WATCH },
        { ...googleHeaders("exists"), "X-Goog-Resource-ID": "someone-else" }
      )
    ).rejects.toThrow(/Unauthorized webhook call/);
  });

  test("explains a mismatch without weakening the check", async () => {
    await expect(
      run({ [STATE_KEY]: WATCH }, { "X-Goog-Resource-State": "exists" })
    ).rejects.toThrow(/does not match the Google Calendar watch stored/);
  });

  test("acknowledges a sync notification on the Log Messages branch", async () => {
    const result = await run({ [STATE_KEY]: WATCH }, googleHeaders("sync"));

    expect(result.branch).toBe("Log Messages");
    expect(bodyData(result).notification).toEqual({
      resourceState: "sync",
      resourceId: WATCH.resourceId,
      timestamp: expect.any(String),
      type: "sync",
    });
  });

  test("loads the changes since the stored sync token on an exists notification", async () => {
    apiScope().get(calendarPath).reply(200, calendarResource, JSON_HEADERS);
    apiScope()
      .get(eventsPath)
      .query((query) => query.syncToken === "token-1")
      .reply(
        200,
        {
          items: [
            {
              id: "created-1",
              status: "confirmed",
              summary: "New",
              created: "2026-01-07T08:00:00.000Z",
              updated: "2026-01-07T08:00:00.500Z",
              organizer: { email: "owner@example.com" },
            },
            {
              id: "updated-1",
              status: "confirmed",
              created: "2026-01-01T08:00:00.000Z",
              updated: "2026-01-07T08:00:00.000Z",
            },
            { id: "deleted-1", status: "cancelled" },
            { id: "unknown-1", status: "confirmed" },
          ],
          nextSyncToken: "token-2",
        },
        JSON_HEADERS
      );

    const crossFlowState: Record<string, unknown> = {
      [STATE_KEY]: WATCH,
      [SYNC_KEY]: "token-1",
    };
    const result = await run(crossFlowState, googleHeaders("exists"));
    const data = bodyData(result);

    expect(result.branch).toBe("Push Notifications");
    expect(data.calendar).toEqual({
      id: calendarResource.id,
      summary: calendarResource.summary,
      description: calendarResource.description,
      timeZone: calendarResource.timeZone,
    });
    expect(data.changes.summary).toEqual({
      totalChanges: 4,
      created: 1,
      updated: 1,
      deleted: 1,
      syncTokenAvailable: true,
      syncTokenUpdated: true,
    });
    expect(data.changes.createdEvents[0]).toMatchObject({
      id: "created-1",
      changeType: "created",
      organizer: "owner@example.com",
    });
    expect(data.changes.updatedEvents[0]).toMatchObject({
      id: "updated-1",
      summary: "[No title]",
    });
    expect(data.changes.deletedEvents[0].id).toBe("deleted-1");
    expect(
      data.changes.allChanges.map((e: { changeType: string }) => e.changeType)
    ).toEqual(["created", "updated", "deleted", "unknown"]);
    expect(data.notification).toMatchObject({
      resourceState: "exists",
      changedFields: "content",
      resourceId: WATCH.resourceId,
    });
    expect(crossFlowState[SYNC_KEY]).toBe("token-2");
  });

  test("fails when an exists notification arrives with no stored sync token", async () => {
    apiScope().get(calendarPath).reply(200, calendarResource, JSON_HEADERS);

    await expect(
      run({ [STATE_KEY]: WATCH }, googleHeaders("exists"))
    ).rejects.toThrow("No sync token found in state");
  });

  test("re-establishes the baseline when the sync token has expired", async () => {
    apiScope().get(calendarPath).reply(200, calendarResource, JSON_HEADERS);
    apiScope()
      .get(eventsPath)
      .query((query) => query.syncToken === "expired")
      .reply(410, { error: { code: 410, message: "Gone" } }, JSON_HEADERS);
    apiScope()
      .get(eventsPath)
      .query((query) => query.syncToken === undefined)
      .reply(200, { items: [], nextSyncToken: "fresh" }, JSON_HEADERS);

    const crossFlowState: Record<string, unknown> = {
      [STATE_KEY]: WATCH,
      [SYNC_KEY]: "expired",
    };
    const result = await run(crossFlowState, googleHeaders("exists"));
    const data = bodyData(result);

    expect(data.changes.summary.totalChanges).toBe(0);
    expect(data.changes.allChanges).toEqual([]);
    expect(data.notification).toMatchObject({
      resourceState: "resync",
      reason: "sync_token_expired",
    });
    expect(crossFlowState[SYNC_KEY]).toBe("fresh");
    expect(typeof crossFlowState[LAST_LIST_KEY]).toBe("string");
  });

  test("reports a not_exists notification without calling the API", async () => {
    const result = await run(
      { [STATE_KEY]: WATCH },
      googleHeaders("not_exists")
    );

    expect(bodyData(result)).toMatchObject({ calendar: null, changes: null });
    expect(bodyData(result).notification.resourceState).toBe("not_exists");
  });

  test("renews the watch on a scheduled run and stores the new one", async () => {
    const stop = apiScope()
      .post("/calendar/v3/channels/stop", {
        id: WATCH.channelId,
        resourceId: WATCH.resourceId,
      })
      .reply(204);
    const watch = apiScope()
      .post(`${eventsPath}/watch`, (body) => body.type === "web_hook")
      .reply(
        200,
        { id: "channel-2", resourceId: "resource-2", expiration: "1999" },
        JSON_HEADERS
      );

    const crossFlowState: Record<string, unknown> = { [STATE_KEY]: WATCH };
    const result = await run(crossFlowState, {
      "prismatic-invoke-type": "Scheduled",
    });

    expect(stop.isDone()).toBe(true);
    expect(watch.isDone()).toBe(true);
    expect(result.branch).toBe("Log Messages");
    expect(crossFlowState[STATE_KEY]).toEqual({
      channelId: "channel-2",
      resourceId: "resource-2",
      expiration: "1999",
    });
  });
});
