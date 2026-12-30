import type {
  ActionContext,
  PollingContext,
  TriggerPayload,
} from "@prismatic-io/spectral";
import { defaultTriggerPayload } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  connection,
  JSON_HEADERS,
} from "../testHelpers";
import { pollEventsTriggerPerform } from "./pollEventsTriggerPerform";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const eventsPath = `/calendar/v3/calendars/${CALENDAR_ID}/events`;
const CREATED = {
  id: "created-1",
  status: "confirmed",
  summary: "New",
  created: "2026-01-07T08:00:00.000Z",
  updated: "2026-01-07T08:00:00.500Z",
};
const UPDATED = {
  id: "updated-1",
  status: "confirmed",
  summary: "Changed",
  created: "2026-01-01T08:00:00.000Z",
  updated: "2026-01-07T08:00:00.000Z",
};
const DELETED = { id: "deleted-1", status: "cancelled" };
const UNKNOWN = { id: "unknown-1", status: "confirmed" };

const statefulPolling = (initial: Record<string, unknown> = {}) => {
  let state = initial;
  return {
    polling: {
      getState: () => state,
      setState: (next: Record<string, unknown>) => {
        state = next;
      },
    },
    read: () => state,
  };
};

const run = (
  polling: ReturnType<typeof statefulPolling>["polling"],
  options: {
    batching?: boolean;
    paginationState?: Record<string, unknown>;
    lookBackDate?: string;
  } = {}
) =>
  pollEventsTriggerPerform(
    {
      polling,
      batch: { enabled: options.batching === true, batchSize: 50 },
      debug: { enabled: false },
      logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() },
    } as unknown as ActionContext & PollingContext,
    {
      ...defaultTriggerPayload(),
      paginationState: options.paginationState,
    } as TriggerPayload,
    {
      connection,
      calendarId: CALENDAR_ID,
      lookBackDate: options.lookBackDate ?? "",
    }
  );

const replyOnce = (status: number, reply: Record<string, unknown>) => {
  const sent: { query?: Record<string, unknown> } = {};
  apiScope()
    .get(eventsPath)
    .query((query) => {
      sent.query = query;
      return true;
    })
    .reply(status, reply, JSON_HEADERS);
  return sent;
};

const changesOf = (result: { payload: TriggerPayload }) =>
  (result.payload.body.data as Record<string, any>).changes;

describe("pollEventsTriggerPerform first poll", () => {
  test("stores a sync token and delivers nothing when no look-back date is set", async () => {
    const sent = replyOnce(200, { items: [CREATED], nextSyncToken: "token-1" });

    const { polling, read } = statefulPolling();
    const result = await run(polling);

    expect(sent.query?.syncToken).toBeUndefined();
    expect(typeof sent.query?.updatedMin).toBe("string");
    expect(changesOf(result).allChanges).toEqual([]);
    expect(result.polledNoChanges).toBe(true);
    expect(read().syncToken).toBe("token-1");
    expect(typeof read().lastPolledAt).toBe("string");
  });

  test("delivers history from the look-back date", async () => {
    const sent = replyOnce(200, {
      items: [CREATED, UPDATED],
      nextSyncToken: "token-1",
    });

    const { polling } = statefulPolling();
    const result = await run(polling, { lookBackDate: "2026-01-01" });

    expect(sent.query?.updatedMin).toBe("2026-01-01T00:00:00.000Z");
    expect(changesOf(result).summary).toMatchObject({
      totalChanges: 2,
      created: 1,
      updated: 1,
      deleted: 0,
      syncTokenAvailable: true,
    });
    expect(result.polledNoChanges).toBe(false);
  });
});

describe("pollEventsTriggerPerform incremental poll", () => {
  test("reads the changes since the stored sync token and classifies them", async () => {
    const sent = replyOnce(200, {
      items: [CREATED, UPDATED, DELETED, UNKNOWN],
      nextSyncToken: "token-2",
    });

    const { polling, read } = statefulPolling({
      syncToken: "token-1",
      lastPolledAt: "2026-01-06T00:00:00.000Z",
    });
    const result = await run(polling);
    const changes = changesOf(result);

    expect(sent.query?.syncToken).toBe("token-1");
    expect(changes.createdEvents.map((e: { id: string }) => e.id)).toEqual([
      "created-1",
    ]);
    expect(changes.updatedEvents.map((e: { id: string }) => e.id)).toEqual([
      "updated-1",
    ]);
    expect(changes.deletedEvents.map((e: { id: string }) => e.id)).toEqual([
      "deleted-1",
    ]);
    expect(
      changes.allChanges.map((e: { changeType: string }) => e.changeType)
    ).toEqual(["created", "updated", "deleted", "unknown"]);
    expect(changes.deletedEvents[0].summary).toBe("[No title]");
    expect(read().syncToken).toBe("token-2");
    expect(read().lastPolledAt > "2026-01-06T00:00:00.000Z").toBe(true);
    expect(result.payload.paginationState).toBeUndefined();
  });

  test("reports no changes when the sync token yields nothing", async () => {
    replyOnce(200, { items: [], nextSyncToken: "token-2" });

    const { polling } = statefulPolling({ syncToken: "token-1" });
    const result = await run(polling);

    expect(result.polledNoChanges).toBe(true);
  });

  test("walks every page in one poll when batching is off", async () => {
    replyOnce(200, { items: [CREATED], nextPageToken: "p2" });
    const second = replyOnce(200, {
      items: [UPDATED],
      nextSyncToken: "token-2",
    });

    const { polling, read } = statefulPolling({ syncToken: "token-1" });
    const result = await run(polling);

    expect(second.query?.pageToken).toBe("p2");
    expect(changesOf(result).summary.totalChanges).toBe(2);
    expect(read().syncToken).toBe("token-2");
  });

  test("resyncs from the last poll time when the sync token has expired", async () => {
    replyOnce(410, { error: { code: 410, message: "Gone" } });
    const resync = replyOnce(200, { items: [UPDATED], nextSyncToken: "fresh" });

    const { polling, read } = statefulPolling({
      syncToken: "expired",
      lastPolledAt: "2026-01-06T00:00:00.000Z",
    });
    const result = await run(polling);

    expect(resync.query?.syncToken).toBeUndefined();
    expect(resync.query?.updatedMin).toBe("2026-01-06T00:00:00.000Z");
    expect(changesOf(result).summary.totalChanges).toBe(1);
    expect(read().syncToken).toBe("fresh");
  });

  test("surfaces an API error that is not an expired sync token", async () => {
    replyOnce(500, { error: { code: 500, message: "Backend Error" } });

    const { polling } = statefulPolling({ syncToken: "token-1" });

    await expect(run(polling)).rejects.toThrow();
  });
});

describe("pollEventsTriggerPerform batched drain", () => {
  test("reads one capped page and hands the next page back", async () => {
    const sent = replyOnce(200, { items: [CREATED], nextPageToken: "p2" });

    const { polling, read } = statefulPolling({
      syncToken: "token-1",
      lastPolledAt: "2026-01-06T00:00:00.000Z",
    });
    const result = await run(polling, { batching: true });

    expect(sent.query?.maxResults).toBe("50");
    expect(result.payload.paginationState).toEqual({
      syncToken: "token-1",
      pageToken: "p2",
      drainStartedAt: expect.any(String),
    });
    expect(read().lastPolledAt).toBe("2026-01-06T00:00:00.000Z");
    expect(result.polledNoChanges).toBe(false);
  });

  test("commits the watermark the drain started with on its last page", async () => {
    const sent = replyOnce(200, { items: [UPDATED], nextSyncToken: "token-2" });

    const { polling, read } = statefulPolling({
      syncToken: "token-1",
      lastPolledAt: "2026-01-06T00:00:00.000Z",
    });
    const result = await run(polling, {
      batching: true,
      paginationState: {
        syncToken: "token-1",
        pageToken: "p2",
        drainStartedAt: "2026-01-07T00:00:00.000Z",
      },
    });

    expect(sent.query?.pageToken).toBe("p2");
    expect(sent.query?.syncToken).toBeUndefined();
    expect(result.payload.paginationState).toBeUndefined();
    expect(read()).toEqual({
      syncToken: "token-2",
      lastPolledAt: "2026-01-07T00:00:00.000Z",
    });
  });

  test("never reports no changes on a platform-driven round", async () => {
    replyOnce(200, { items: [], nextSyncToken: "token-2" });

    const { polling } = statefulPolling({ syncToken: "token-1" });
    const result = await run(polling, {
      batching: true,
      paginationState: {
        syncToken: "token-1",
        pageToken: "p2",
        drainStartedAt: "2026-01-07T00:00:00.000Z",
      },
    });

    expect(result.polledNoChanges).toBe(false);
  });

  test("delivers the first page of history on a batched first poll", async () => {
    const sent = replyOnce(200, { items: [CREATED], nextPageToken: "p2" });

    const { polling } = statefulPolling();
    const result = await run(polling, {
      batching: true,
      lookBackDate: "2026-01-01",
    });

    expect(sent.query?.maxResults).toBe("50");
    expect(changesOf(result).summary.totalChanges).toBe(1);
    expect(result.payload.paginationState).toMatchObject({ pageToken: "p2" });
  });
});
