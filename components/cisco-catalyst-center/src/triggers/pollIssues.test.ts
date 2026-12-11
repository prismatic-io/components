import type { TriggerPayload } from "@prismatic-io/spectral";
import { defaultTriggerPayload } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  test,
  vi,
} from "vitest";
import {
  ASSURANCE_ISSUES_PATH,
  AssuranceIssueStatus,
  ISSUE_INDEXING_LAG_MS,
  ISSUE_POLL_PAGE_SIZE,
  MAX_BATCHED_ISSUES,
} from "../constants";
import {
  catalystFixture,
  createPollingStore,
  invokePollingTrigger,
} from "../testHelpers";
import type { AssuranceIssueDetail, IssuePollingState } from "../types";
import { pollIssues } from "./pollIssues";

const MINUTE_MS = 60 * 1000;

const FIRST_POLL_AT = 1735689600000;
const SECOND_POLL_AT = FIRST_POLL_AT + 5 * MINUTE_MS;

const SITE_ID = "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b";

const issue = (
  issueId: string,
  firstOccurredTime: number,
): AssuranceIssueDetail => ({
  issueId,
  name: `Interface down (${issueId})`,
  priority: "P2",
  status: AssuranceIssueStatus.Active,
  firstOccurredTime,
  mostRecentOccurredTime: firstOccurredTime,
});

const defaultParams = {
  pollSiteId: undefined,
  pollPriority: undefined,
  pollIssueStatus: AssuranceIssueStatus.Active,
  lookBackDate: undefined,
};

const OVERLAP_ONLY_LOWER = FIRST_POLL_AT - ISSUE_INDEXING_LAG_MS;

const windowQuery = (
  startTime: number,
  endTime: number,
  extra: Record<string, string> = {},
) => ({
  startTime: `${startTime}`,
  endTime: `${endTime}`,
  status: AssuranceIssueStatus.Active,
  offset: "1",
  limit: `${ISSUE_POLL_PAGE_SIZE}`,
  ...extra,
});

interface PollResult {
  payload: TriggerPayload;
  polledNoChanges: boolean;
}

const poll = (
  store: ReturnType<typeof createPollingStore>,
  connection: unknown,
  params: Record<string, unknown> = {},
  contextOverrides: Record<string, unknown> = {},
) =>
  invokePollingTrigger<PollResult>(
    pollIssues,
    store,
    defaultTriggerPayload(),
    {
      connection,
      ...defaultParams,
      ...params,
    },
    contextOverrides,
  );

const stateOf = (store: ReturnType<typeof createPollingStore>) =>
  store.state as unknown as IssuePollingState;

beforeAll(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
});

afterAll(() => {
  vi.useRealTimers();
});

afterEach(() => nock.cleanAll());

describe("pollIssues window", () => {
  test("starts the first run exactly at the Look-back Date", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const lookBackDate = FIRST_POLL_AT - 2 * 24 * 60 * MINUTE_MS;
    const { connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(windowQuery(lookBackDate, FIRST_POLL_AT))
      .reply(200, { response: [] });

    await poll(createPollingStore(), connection, { lookBackDate });

    expect(scope.isDone()).toBe(true);
  });

  test("reads only the indexing overlap on a first run with no Look-back Date", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(windowQuery(OVERLAP_ONLY_LOWER, FIRST_POLL_AT))
      .reply(200, { response: [] });

    await poll(createPollingStore(), connection);

    expect(scope.isDone()).toBe(true);
  });

  test("ignores the Look-back Date once a cursor is stored", async () => {
    const cursor = FIRST_POLL_AT - 2 * MINUTE_MS;
    const store = createPollingStore({ cursor, seenIssueIds: [] });

    vi.setSystemTime(SECOND_POLL_AT);
    const { connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(windowQuery(cursor - ISSUE_INDEXING_LAG_MS, SECOND_POLL_AT))
      .reply(200, { response: [] });

    await poll(store, connection, {
      lookBackDate: FIRST_POLL_AT - 30 * 24 * 60 * MINUTE_MS,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("sends the optional site and priority filters when configured", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(
        windowQuery(OVERLAP_ONLY_LOWER, FIRST_POLL_AT, {
          siteId: SITE_ID,
          priority: "P1",
          status: AssuranceIssueStatus.Resolved,
        }),
      )
      .reply(200, { response: [] });

    await poll(createPollingStore(), connection, {
      pollSiteId: SITE_ID,
      pollPriority: "P1",
      pollIssueStatus: AssuranceIssueStatus.Resolved,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("starts the next window one indexing lag before the stored cursor", async () => {
    const cursor = FIRST_POLL_AT - 2 * MINUTE_MS;
    const store = createPollingStore({ cursor, seenIssueIds: [] });

    vi.setSystemTime(SECOND_POLL_AT);
    const { connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(windowQuery(cursor - ISSUE_INDEXING_LAG_MS, SECOND_POLL_AT))
      .reply(200, { response: [] });

    await poll(store, connection);

    expect(scope.isDone()).toBe(true);
  });
});

describe("pollIssues paging", () => {
  test("requests pages of 25 issues, the most the endpoint accepts", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();

    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(windowQuery(OVERLAP_ONLY_LOWER, FIRST_POLL_AT, { limit: "25" }))
      .reply(200, { response: [] });

    await poll(createPollingStore(), connection);

    expect(scope.isDone()).toBe(true);
  });

  test("reads every page until a short page, starting at offset 1", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    const lower = OVERLAP_ONLY_LOWER;
    const fullPage = Array.from({ length: ISSUE_POLL_PAGE_SIZE }, (_, i) =>
      issue(`issue-${i}`, FIRST_POLL_AT - 10 * MINUTE_MS),
    );
    const lastPage = [issue("issue-last", FIRST_POLL_AT - 10 * MINUTE_MS)];

    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(windowQuery(lower, FIRST_POLL_AT))
      .reply(200, { response: fullPage })
      .get(ASSURANCE_ISSUES_PATH)
      .query(
        windowQuery(lower, FIRST_POLL_AT, {
          offset: `${1 + ISSUE_POLL_PAGE_SIZE}`,
        }),
      )
      .reply(200, { response: lastPage });

    const { result } = await poll(createPollingStore(), connection);

    expect(scope.isDone()).toBe(true);
    expect(result.payload.body.data).toHaveLength(ISSUE_POLL_PAGE_SIZE + 1);
  });
});

describe("pollIssues new-issue selection", () => {
  test("emits only issues that first occurred inside the window", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    const fresh = issue("issue-fresh", FIRST_POLL_AT - MINUTE_MS);
    const recurringOld = {
      ...issue("issue-old", FIRST_POLL_AT - 3 * 24 * 60 * MINUTE_MS),
      mostRecentOccurredTime: FIRST_POLL_AT - MINUTE_MS,
    };
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(200, { response: [recurringOld, fresh] });

    const { result } = await poll(createPollingStore(), connection);

    expect(result.payload.body.data).toEqual([fresh]);
    expect(result.polledNoChanges).toBe(false);
  });

  test("emits an issue once across two runs whose windows overlap", async () => {
    const { connection, scope } = catalystFixture();
    const store = createPollingStore();
    const boundary = issue("issue-boundary", FIRST_POLL_AT - MINUTE_MS);

    vi.setSystemTime(FIRST_POLL_AT);
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(200, { response: [boundary] });
    const first = await poll(store, connection);

    vi.setSystemTime(SECOND_POLL_AT);
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(200, { response: [boundary] });
    const second = await poll(store, connection);

    expect(first.result.payload.body.data).toEqual([boundary]);
    expect(second.result.payload.body.data).toEqual([]);
    expect(second.result.polledNoChanges).toBe(true);
    expect(scope.isDone()).toBe(true);
  });

  test("stores the latest first occurrence as the cursor", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(200, {
        response: [
          issue("issue-a", FIRST_POLL_AT - 20 * MINUTE_MS),
          issue("issue-b", FIRST_POLL_AT - 3 * MINUTE_MS),
        ],
      });

    const store = createPollingStore();
    await poll(store, connection, {
      lookBackDate: FIRST_POLL_AT - 60 * MINUTE_MS,
    });

    expect(stateOf(store)).toEqual({
      cursor: FIRST_POLL_AT - 3 * MINUTE_MS,
      seenIssueIds: ["issue-b"],
    });
  });

  test("advances the cursor to now minus the indexing lag on an empty window", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    scope.get(ASSURANCE_ISSUES_PATH).query(true).reply(200, { response: [] });

    const store = createPollingStore();
    await poll(store, connection);

    expect(stateOf(store)).toEqual({
      cursor: FIRST_POLL_AT - ISSUE_INDEXING_LAG_MS,
      seenIssueIds: [],
    });
  });
});

describe("pollIssues result envelope", () => {
  test("reports no changes when the window turned up nothing new", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    scope.get(ASSURANCE_ISSUES_PATH).query(true).reply(200, { response: [] });

    const { result } = await poll(createPollingStore(), connection);

    expect(result.polledNoChanges).toBe(true);
    expect(result.payload.body.data).toEqual([]);
  });

  test("treats a response with no issue array as an empty window", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    scope.get(ASSURANCE_ISSUES_PATH).query(true).reply(200, {});

    const { result } = await poll(createPollingStore(), connection);

    expect(result.polledNoChanges).toBe(true);
    expect(result.payload.body.data).toEqual([]);
  });

  test("replaces the payload body with the new issues and keeps the envelope", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    const fresh = issue("issue-1", FIRST_POLL_AT - MINUTE_MS);
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(200, { response: [fresh] });

    const { result } = await poll(createPollingStore(), connection);

    expect(result.payload.body.data).toEqual([fresh]);
    expect(result.payload.executionId).toBe(
      defaultTriggerPayload().executionId,
    );
  });

  test("logs the window and the counts when debug is enabled", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(200, { response: [issue("issue-1", FIRST_POLL_AT - MINUTE_MS)] });

    const { loggerMock } = await poll(
      createPollingStore(),
      connection,
      {},
      { debug: { enabled: true } },
    );

    expect(loggerMock.debug).toHaveBeenCalledWith(
      expect.stringContaining(
        `Read 1 issues between ${OVERLAP_ONLY_LOWER} and ${FIRST_POLL_AT}; 1 are new`,
      ),
    );
  });
});

describe("pollIssues debug logging", () => {
  test("logs nothing when debug is disabled", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(200, { response: [issue("issue-1", FIRST_POLL_AT - MINUTE_MS)] });

    const { loggerMock } = await poll(createPollingStore(), connection);

    expect(loggerMock.debug).not.toHaveBeenCalled();
  });
});

describe("pollIssues batching page clamp", () => {
  const backlog = () =>
    Array.from({ length: MAX_BATCHED_ISSUES + 1 }, (_, i) =>
      issue(`issue-${i}`, FIRST_POLL_AT - MINUTE_MS - i),
    );

  const serveBacklog = (
    scope: ReturnType<typeof catalystFixture>["scope"],
    issues: AssuranceIssueDetail[],
  ) => {
    for (
      let offset = 0;
      offset < issues.length;
      offset += ISSUE_POLL_PAGE_SIZE
    ) {
      scope
        .get(ASSURANCE_ISSUES_PATH)
        .query(
          windowQuery(OVERLAP_ONLY_LOWER, FIRST_POLL_AT, {
            offset: `${offset + 1}`,
          }),
        )
        .reply(200, {
          response: issues.slice(offset, offset + ISSUE_POLL_PAGE_SIZE),
        });
    }
  };

  test("emits at most the batched cap, earliest first, when the flow batches", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    serveBacklog(scope, backlog());

    const store = createPollingStore();
    const { result } = await poll(
      store,
      connection,
      {},
      { batch: { enabled: true, batchSize: 50 } },
    );

    const emitted = result.payload.body.data as AssuranceIssueDetail[];
    expect(emitted).toHaveLength(MAX_BATCHED_ISSUES);
    expect(emitted[0]?.issueId).toBe(`issue-${MAX_BATCHED_ISSUES}`);
    expect(emitted.map((entry) => entry.issueId)).not.toContain("issue-0");
    expect(stateOf(store).cursor).toBe(FIRST_POLL_AT - MINUTE_MS - 1);
  });

  test("emits the whole window when the flow does not batch", async () => {
    vi.setSystemTime(FIRST_POLL_AT);
    const { connection, scope } = catalystFixture();
    const issues = backlog();
    serveBacklog(scope, issues);

    const { result } = await poll(
      createPollingStore(),
      connection,
      {},
      { batch: { enabled: false } },
    );

    expect(result.payload.body.data).toEqual(issues);
  });
});

describe("pollIssues trigger resolver", () => {
  const resolveItems = pollIssues.triggerResolver?.resolveItems;
  if (!resolveItems) {
    throw new Error("pollIssues no longer declares a resolveItems resolver");
  }
  test("declares batching support with a default batch size", () => {
    expect(pollIssues.triggerResolverSupport).toBe("valid");
    expect(pollIssues.batchConfig).toEqual({ batchSize: 50 });
  });

  test("flattens the polled issues into created change records", () => {
    const first = issue("issue-1", FIRST_POLL_AT);
    const second = issue("issue-2", FIRST_POLL_AT);
    const payload = {
      ...defaultTriggerPayload(),
      body: { data: [first, second] },
    };

    const items = resolveItems(undefined as never, { payload } as never);

    expect(items).toEqual([
      { changeType: "created", record: first },
      { changeType: "created", record: second },
    ]);
  });

  test("returns an empty list when the payload body carries no data", () => {
    const payload = { ...defaultTriggerPayload(), body: {} };

    const items = resolveItems(undefined as never, { payload } as never);

    expect(items).toEqual([]);
  });
});
