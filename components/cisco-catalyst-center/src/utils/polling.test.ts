import { describe, expect, test } from "vitest";
import { ISSUE_INDEXING_LAG_MS } from "../constants";
import type { AssuranceIssueDetail } from "../types";
import { resolveIssueChanges, selectNewIssues } from "./polling";

const NOW = 1735689600000;
const MINUTE_MS = 60 * 1000;

const issue = (
  issueId: string,
  firstOccurredTime: number = NOW - MINUTE_MS,
): AssuranceIssueDetail => ({
  issueId,
  name: `Interface down (${issueId})`,
  priority: "P2",
  firstOccurredTime,
  mostRecentOccurredTime: firstOccurredTime,
});

describe("resolveIssueChanges", () => {
  test("tags every issue as created and preserves the record", () => {
    const first = issue("issue-1");
    const second = issue("issue-2");

    expect(resolveIssueChanges([first, second])).toEqual([
      { changeType: "created", record: first },
      { changeType: "created", record: second },
    ]);
  });

  test("returns an empty list for an empty array", () => {
    expect(resolveIssueChanges([])).toEqual([]);
  });

  test("returns an empty list when the payload carried no data", () => {
    expect(resolveIssueChanges(undefined)).toEqual([]);
  });

  test("passes the record through by reference rather than copying it", () => {
    const record = issue("issue-1");
    const [change] = resolveIssueChanges([record]);
    expect(change.record).toBe(record);
  });
});

describe("selectNewIssues", () => {
  const lowerBound = NOW - 60 * MINUTE_MS;

  test("emits every issue that first occurred inside the window on the first run", () => {
    const a = issue("issue-a", NOW - 30 * MINUTE_MS);
    const b = issue("issue-b", NOW - 10 * MINUTE_MS);

    const { newIssues } = selectNewIssues([a, b], undefined, lowerBound, NOW);

    expect(newIssues).toEqual([a, b]);
  });

  test("drops an issue that first occurred before the window, even when it recurs inside it", () => {
    const recurring = {
      ...issue("issue-old", lowerBound - MINUTE_MS),
      mostRecentOccurredTime: NOW - MINUTE_MS,
    };

    const { newIssues } = selectNewIssues(
      [recurring],
      undefined,
      lowerBound,
      NOW,
    );

    expect(newIssues).toEqual([]);
  });

  test("treats the lower bound as inclusive", () => {
    const atBound = issue("issue-at-bound", lowerBound);

    const { newIssues } = selectNewIssues(
      [atBound],
      undefined,
      lowerBound,
      NOW,
    );

    expect(newIssues).toEqual([atBound]);
  });

  test("skips an issue with no numeric firstOccurredTime rather than guessing", () => {
    const undated = { issueId: "issue-undated", name: "No timestamp" };

    const { newIssues } = selectNewIssues(
      [undated as AssuranceIssueDetail],
      undefined,
      lowerBound,
      NOW,
    );

    expect(newIssues).toEqual([]);
  });

  test("suppresses an issue already emitted inside the overlap band", () => {
    const seen = issue("issue-seen", NOW - 5 * MINUTE_MS);
    const fresh = issue("issue-fresh", NOW - 2 * MINUTE_MS);

    const { newIssues } = selectNewIssues(
      [seen, fresh],
      { cursor: NOW - 5 * MINUTE_MS, seenIssueIds: ["issue-seen"] },
      lowerBound,
      NOW,
    );

    expect(newIssues).toEqual([fresh]);
  });

  test("moves the cursor to the latest first occurrence observed", () => {
    const { nextState } = selectNewIssues(
      [
        issue("issue-a", NOW - 30 * MINUTE_MS),
        issue("issue-b", NOW - 10 * MINUTE_MS),
      ],
      undefined,
      lowerBound,
      NOW,
    );

    expect(nextState.cursor).toBe(NOW - 10 * MINUTE_MS);
  });

  test("never moves the cursor backwards when only older issues arrive", () => {
    const previousCursor = NOW - 5 * MINUTE_MS;

    const { nextState } = selectNewIssues(
      [issue("issue-late", NOW - 12 * MINUTE_MS)],
      { cursor: previousCursor, seenIssueIds: [] },
      lowerBound,
      NOW,
    );

    expect(nextState.cursor).toBe(previousCursor);
  });

  test("advances the cursor to now minus the indexing lag when the window was empty", () => {
    const { nextState } = selectNewIssues(
      [],
      { cursor: NOW - 120 * MINUTE_MS, seenIssueIds: [] },
      lowerBound,
      NOW,
    );

    expect(nextState.cursor).toBe(NOW - ISSUE_INDEXING_LAG_MS);
  });

  test("advances the cursor when the window holds only issues already emitted", () => {
    const lastEmittedAt = NOW - 7 * 24 * 60 * MINUTE_MS;
    const { newIssues, nextState } = selectNewIssues(
      [issue("issue-old", lastEmittedAt)],
      { cursor: lastEmittedAt, seenIssueIds: ["issue-old"] },
      lastEmittedAt - ISSUE_INDEXING_LAG_MS,
      NOW,
    );

    expect(newIssues).toEqual([]);
    expect(nextState.cursor).toBe(NOW - ISSUE_INDEXING_LAG_MS);
    expect(nextState.seenIssueIds).toEqual([]);
  });

  test("keeps only the ids inside the overlap band of the new cursor", () => {
    const outside = issue("issue-outside", NOW - 40 * MINUTE_MS);
    const inside = issue("issue-inside", NOW - 10 * MINUTE_MS);
    const latest = issue("issue-latest", NOW - MINUTE_MS);

    const { nextState } = selectNewIssues(
      [outside, inside, latest],
      undefined,
      lowerBound,
      NOW,
    );

    expect(nextState.seenIssueIds).toEqual(["issue-inside", "issue-latest"]);
  });

  test("emits a late-indexed issue once, inside the indexing lag", () => {
    const first = selectNewIssues(
      [issue("issue-a", NOW - 2 * MINUTE_MS)],
      undefined,
      lowerBound,
      NOW,
    );
    const secondNow = NOW + 5 * MINUTE_MS;
    const secondLower = first.nextState.cursor - ISSUE_INDEXING_LAG_MS;
    const late = issue("issue-late", NOW - 4 * MINUTE_MS);

    const second = selectNewIssues(
      [issue("issue-a", NOW - 2 * MINUTE_MS), late],
      first.nextState,
      secondLower,
      secondNow,
    );

    expect(second.newIssues).toEqual([late]);

    const third = selectNewIssues(
      [issue("issue-a", NOW - 2 * MINUTE_MS), late],
      second.nextState,
      second.nextState.cursor - ISSUE_INDEXING_LAG_MS,
      secondNow + 5 * MINUTE_MS,
    );

    expect(third.newIssues).toEqual([]);
  });
});

describe("selectNewIssues with a cap", () => {
  const lowerBound = NOW - 60 * MINUTE_MS;

  test("emits at most the cap, earliest first occurrence first", () => {
    const late = issue("issue-late", NOW - 5 * MINUTE_MS);
    const early = issue("issue-early", NOW - 50 * MINUTE_MS);
    const middle = issue("issue-middle", NOW - 30 * MINUTE_MS);

    const { newIssues } = selectNewIssues(
      [late, early, middle],
      undefined,
      lowerBound,
      NOW,
      2,
    );

    expect(newIssues).toEqual([early, middle]);
  });

  test("moves the cursor only to the last emitted issue and remembers only what was emitted", () => {
    const early = issue("issue-early", NOW - 50 * MINUTE_MS);
    const middle = issue("issue-middle", NOW - 45 * MINUTE_MS);
    const late = issue("issue-late", NOW - 5 * MINUTE_MS);

    const { nextState } = selectNewIssues(
      [late, early, middle],
      undefined,
      lowerBound,
      NOW,
      2,
    );

    expect(nextState).toEqual({
      cursor: NOW - 45 * MINUTE_MS,
      seenIssueIds: ["issue-early", "issue-middle"],
    });
  });

  test("leaves an unemitted issue that shares the last emitted timestamp for the next run", () => {
    const at = NOW - 20 * MINUTE_MS;
    const a = issue("issue-a", at);
    const b = issue("issue-b", at);

    const first = selectNewIssues([a, b], undefined, lowerBound, NOW, 1);
    const second = selectNewIssues(
      [a, b],
      first.nextState,
      first.nextState.cursor - ISSUE_INDEXING_LAG_MS,
      NOW + 5 * MINUTE_MS,
      1,
    );

    expect(first.newIssues).toEqual([a]);
    expect(second.newIssues).toEqual([b]);
  });

  test("drains a backlog over several runs, emitting each issue once", () => {
    const backlog = Array.from({ length: 7 }, (_, i) =>
      issue(`issue-${i}`, NOW - (50 - i * 5) * MINUTE_MS),
    );
    const emitted: string[] = [];
    let state: ReturnType<typeof selectNewIssues>["nextState"] | undefined;
    let bound = lowerBound;

    for (let run = 0; run < 4; run++) {
      const result = selectNewIssues(
        backlog,
        state,
        bound,
        NOW + run * MINUTE_MS,
        3,
      );
      emitted.push(...result.newIssues.map((entry) => entry.issueId));
      state = result.nextState;
      bound = state.cursor - ISSUE_INDEXING_LAG_MS;
    }

    expect(emitted).toEqual(backlog.map((entry) => entry.issueId));
  });

  test("keeps the window's order and every new issue when the window is under the cap", () => {
    const late = issue("issue-late", NOW - 5 * MINUTE_MS);
    const early = issue("issue-early", NOW - 50 * MINUTE_MS);

    const capped = selectNewIssues(
      [late, early],
      undefined,
      lowerBound,
      NOW,
      5,
    );
    const uncapped = selectNewIssues([late, early], undefined, lowerBound, NOW);

    expect(capped).toEqual(uncapped);
  });
});
