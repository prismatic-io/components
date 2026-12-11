import { defaultTriggerPayload } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test, vi } from "vitest";
import {
  ASSURANCE_ISSUES_PATH,
  AssuranceIssueStatus,
  ISSUE_POLL_PAGE_SIZE,
  MAX_PAGES,
} from "../constants";
import {
  catalystFixture,
  createPollingStore,
  invokePollingTrigger,
} from "../testHelpers";
import { pollIssues } from "./pollIssues";

vi.mock("../constants", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../constants")>()),
  MAX_PAGES: 3,
}));

const issue = (index: number) => ({
  issueId: `issue-${index}`,
  name: "Interface down",
  priority: "P2",
  status: AssuranceIssueStatus.Active,
  firstOccurredTime: Date.now() - 60 * 1000,
  mostRecentOccurredTime: Date.now() - 60 * 1000,
});

describe("pollIssues page cap", () => {
  afterEach(() => nock.cleanAll());

  test("fails the run, saving nothing, when the window outgrows the page cap", async () => {
    expect(MAX_PAGES).toBe(3);
    const { connection, scope } = catalystFixture();
    let requested = 0;
    scope
      .get(ASSURANCE_ISSUES_PATH)
      .query(true)
      .times(MAX_PAGES)
      .reply(200, () => {
        requested += 1;
        const first = (requested - 1) * ISSUE_POLL_PAGE_SIZE;
        return {
          response: Array.from({ length: ISSUE_POLL_PAGE_SIZE }, (_, i) =>
            issue(first + i),
          ),
        };
      });

    const store = createPollingStore();
    await expect(
      invokePollingTrigger(pollIssues, store, defaultTriggerPayload(), {
        connection,
        pollSiteId: undefined,
        pollPriority: undefined,
        pollIssueStatus: AssuranceIssueStatus.Active,
        lookBackDate: undefined,
      }),
    ).rejects.toThrow(
      `Stopped after ${MAX_PAGES} pages of ${ISSUE_POLL_PAGE_SIZE} records without reaching the end`,
    );
    expect(requested).toBe(MAX_PAGES);
    expect(store.state).toEqual({});
  });
});
