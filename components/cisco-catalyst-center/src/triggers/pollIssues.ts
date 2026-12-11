import { pollingTrigger } from "@prismatic-io/spectral";
import { createIssuePollingClient } from "../client";
import {
  ASSURANCE_ISSUES_PATH,
  ISSUE_BATCH_SIZE,
  ISSUE_INDEXING_LAG_MS,
  ISSUE_POLL_PAGE_SIZE,
  MAX_BATCHED_ISSUES,
} from "../constants";
import { pollIssuesExamplePayload } from "../examplePayloads/assurance";
import { pollIssuesInputs } from "../inputs";
import type { AssuranceIssueDetail, IssuePollingState } from "../types";
import { fetchPaginated, resolveIssueChanges, selectNewIssues } from "../utils";

export const pollIssues = pollingTrigger({
  display: {
    label: "New Assurance Issues",
    description:
      "Retrieves existing and new assurance issues for a specified Catalyst Center site (or all sites, if omitted). Load history once, check for new issues on a schedule, or both.",
  },
  inputs: pollIssuesInputs,
  examplePayload: pollIssuesExamplePayload,
  triggerResolverSupport: "valid",
  batchConfig: { batchSize: ISSUE_BATCH_SIZE },
  triggerResolver: {
    resolveItems: (_context, { payload }) =>
      resolveIssueChanges(
        payload.body.data as AssuranceIssueDetail[] | undefined,
      ),
  },
  perform: async (
    context,
    payload,
    { connection, lookBackDate, pollSiteId, pollPriority, pollIssueStatus },
  ) => {
    const state = context.polling.getState() as unknown as
      | IssuePollingState
      | undefined;
    const previous = typeof state?.cursor === "number" ? state : undefined;
    const now = Date.now();

    const lowerBound = previous
      ? previous.cursor - ISSUE_INDEXING_LAG_MS
      : (lookBackDate ?? now - ISSUE_INDEXING_LAG_MS);

    const client = await createIssuePollingClient(
      connection,
      context.debug.enabled,
    );
    const issues = await fetchPaginated<AssuranceIssueDetail>(client, {
      path: ASSURANCE_ISSUES_PATH,
      params: {
        startTime: lowerBound,
        endTime: now,
        siteId: pollSiteId,
        priority: pollPriority,
        status: pollIssueStatus,
      },
      fetchAll: true,
      limit: ISSUE_POLL_PAGE_SIZE,
    });

    const isBatching = context.batch?.enabled === true;
    const { newIssues, nextState } = selectNewIssues(
      issues,
      previous,
      lowerBound,
      now,
      isBatching ? MAX_BATCHED_ISSUES : undefined,
    );

    if (context.debug.enabled) {
      context.logger.debug(
        `Read ${issues.length} issues between ${lowerBound} and ${now}; ${newIssues.length} are new. Next cursor ${nextState.cursor}, remembering ${nextState.seenIssueIds.length} id(s) inside the overlap band.`,
      );
    }

    context.polling.setState({ ...nextState });

    return {
      payload: { ...payload, body: { data: newIssues } },
      polledNoChanges: newIssues.length === 0,
    };
  },
});
