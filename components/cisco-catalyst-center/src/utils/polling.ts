import { ISSUE_INDEXING_LAG_MS } from "../constants";
import type {
  AssuranceIssueDetail,
  IssueChange,
  IssuePollingState,
} from "../types";

export const resolveIssueChanges = (
  data: AssuranceIssueDetail[] | undefined,
): IssueChange[] =>
  (data ?? []).map(
    (record): IssueChange => ({ changeType: "created", record }),
  );

const firstOccurrenceOf = (issue: AssuranceIssueDetail): number | undefined =>
  typeof issue.firstOccurredTime === "number"
    ? issue.firstOccurredTime
    : undefined;

export const selectNewIssues = (
  issues: AssuranceIssueDetail[],
  previous: IssuePollingState | undefined,
  lowerBound: number,
  now: number,
  maxIssues?: number,
): { newIssues: AssuranceIssueDetail[]; nextState: IssuePollingState } => {
  const seen = new Set(previous?.seenIssueIds ?? []);
  const inWindow = issues.filter((issue) => {
    const first = firstOccurrenceOf(issue);
    return first !== undefined && first >= lowerBound;
  });
  const candidates = inWindow.filter((issue) => !seen.has(issue.issueId));
  const capped = maxIssues !== undefined && candidates.length > maxIssues;
  const newIssues = capped
    ? [...candidates]
        .sort(
          (a, b) => (firstOccurrenceOf(a) ?? 0) - (firstOccurrenceOf(b) ?? 0),
        )
        .slice(0, maxIssues)
    : candidates;

  const advancedBy = capped ? newIssues : inWindow;
  const latestObserved = advancedBy.reduce(
    (latest, issue) => Math.max(latest, firstOccurrenceOf(issue) ?? 0),
    0,
  );
  const floor = newIssues.length ? 0 : now - ISSUE_INDEXING_LAG_MS;
  const cursor = Math.max(previous?.cursor ?? 0, latestObserved, floor);

  const emitted = new Set(newIssues.map((issue) => issue.issueId));
  const seenIssueIds = inWindow
    .filter(
      (issue) =>
        (seen.has(issue.issueId) || emitted.has(issue.issueId)) &&
        (firstOccurrenceOf(issue) ?? 0) >= cursor - ISSUE_INDEXING_LAG_MS,
    )
    .map((issue) => issue.issueId);

  return { newIssues, nextState: { cursor, seenIssueIds } };
};
