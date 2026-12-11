import type { TriggerPayload } from "@prismatic-io/spectral";
import { defaultTriggerPayload } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test, vi } from "vitest";
import {
  ASSURANCE_ISSUES_PATH,
  AssuranceIssueStatus,
  ISSUE_RATE_LIMIT_RETRIES,
  ISSUE_RATE_LIMIT_RETRY_DELAY_MS,
} from "../constants";
import {
  catalystFixture,
  createPollingStore,
  invokePollingTrigger,
} from "../testHelpers";
import type { IssuePollingState } from "../types";
import { pollIssues } from "./pollIssues";

vi.mock("../constants", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../constants")>()),
  ISSUE_RATE_LIMIT_RETRY_DELAY_MS: 1,
}));

interface PollResult {
  payload: TriggerPayload;
  polledNoChanges: boolean;
}

const poll = (
  store: ReturnType<typeof createPollingStore>,
  connection: unknown,
) =>
  invokePollingTrigger<PollResult>(pollIssues, store, defaultTriggerPayload(), {
    connection,
    pollSiteId: undefined,
    pollPriority: undefined,
    pollIssueStatus: AssuranceIssueStatus.Active,
    lookBackDate: undefined,
  });

const freshIssue = () => ({
  issueId: "issue-1",
  name: "Interface down",
  priority: "P2",
  status: AssuranceIssueStatus.Active,
  firstOccurredTime: Date.now() - 60 * 1000,
  mostRecentOccurredTime: Date.now() - 60 * 1000,
});

describe("pollIssues rate limit", () => {
  afterEach(() => nock.cleanAll());

  test("waits and retries a page the rate limit refused, then emits", async () => {
    expect(ISSUE_RATE_LIMIT_RETRY_DELAY_MS).toBe(1);
    const { connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(429, { message: "Too Many Requests" })
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(200, { response: [freshIssue()] });

    const store = createPollingStore();
    const { result } = await poll(store, connection);

    expect(scope.isDone()).toBe(true);
    expect(
      (result.payload.body as { data: { issueId: string }[] }).data.map(
        (i) => i.issueId,
      ),
    ).toEqual(["issue-1"]);
    expect((store.state as unknown as IssuePollingState).seenIssueIds).toEqual([
      "issue-1",
    ]);
  });

  test("does not retry an error other than the rate limit", async () => {
    const { baseUrl, connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(500, { message: "Internal Server Error" });
    const retry = nock(baseUrl)
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(200, { response: [] });

    await expect(poll(createPollingStore(), connection)).rejects.toThrow();
    expect(retry.isDone()).toBe(false);
  });

  test("fails the run, saving nothing, once the retries are spent", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .times(ISSUE_RATE_LIMIT_RETRIES + 1)
      .reply(429, { message: "Too Many Requests" });

    const store = createPollingStore();
    await expect(poll(store, connection)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
    expect(store.state).toEqual({});
  });

  test("stops at the retry bound and leaves a further reply unconsumed", async () => {
    const { baseUrl, connection, scope } = catalystFixture();
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .times(ISSUE_RATE_LIMIT_RETRIES + 1)
      .reply(429, { message: "Too Many Requests" });
    const extra = nock(baseUrl)
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .reply(200, { response: [freshIssue()] });

    await expect(poll(createPollingStore(), connection)).rejects.toThrow();

    expect(scope.isDone()).toBe(true);
    expect(extra.isDone()).toBe(false);
    expect(nock.pendingMocks()).toHaveLength(1);
  });
});
