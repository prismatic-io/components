import { util } from "@prismatic-io/spectral";
import { describe, expect, test } from "vitest";
import { pollChangesTriggerExamplePayload } from "../examplePayloads";
import type { DynamicsChangesObject, DynamicsRecord } from "../types";
import { planPollingChanges, resolvePollingRecordChanges } from "./polling";

const exampleChanges: DynamicsChangesObject = pollChangesTriggerExamplePayload.payload.body.data;
const { created, updated } = exampleChanges;

describe("resolvePollingRecordChanges", () => {
  test("tags created records before updated records", () => {
    expect(resolvePollingRecordChanges({ created, updated })).toEqual([
      { changeType: "created", record: created?.[0] },
      { changeType: "updated", record: updated?.[0] },
    ]);
  });

  test("returns an empty list for an empty changes object", () => {
    expect(resolvePollingRecordChanges({ created: [], updated: [] })).toEqual([]);
    expect(resolvePollingRecordChanges({})).toEqual([]);
  });

  test("returns an empty list when data is undefined", () => {
    expect(resolvePollingRecordChanges(undefined)).toEqual([]);
  });

  test("tolerates one absent array", () => {
    expect(resolvePollingRecordChanges({ updated })).toEqual([
      { changeType: "updated", record: updated?.[0] },
    ]);
    expect(resolvePollingRecordChanges({ created })).toEqual([
      { changeType: "created", record: created?.[0] },
    ]);
  });
});

describe("planPollingChanges", () => {
  const CURSOR = "2025-05-12T09:00:00Z";
  const BOTH = { created: true, updated: true };

  const record = (
    accountid: string,
    etag: string | undefined,
    createdon: string,
    modifiedon: string
  ): DynamicsRecord => ({
    "@odata.etag": etag,
    accountid,
    createdon: util.types.toDate(createdon),
    modifiedon: util.types.toDate(modifiedon),
  });

  const ids = (records: DynamicsRecord[]) => records.map((item) => item.accountid);

  test("delivers a record saved in the cursor's second that the last poll had not delivered", () => {
    const plan = planPollingChanges(
      [
        record("delivered", 'W/"1"', "2025-01-01T08:00:00Z", CURSOR),
        record("late", 'W/"2"', CURSOR, CURSOR),
      ],
      CURSOR,
      ['W/"1"'],
      BOTH
    );

    expect(ids(plan.created)).toEqual(["late"]);
    expect(ids(plan.updated)).toEqual([]);
    expect(plan.nextState).toEqual({ lastPolledAt: CURSOR, boundaryEtags: ['W/"1"', 'W/"2"'] });
  });

  test("delivers a record again when it changed within the cursor's second", () => {
    const plan = planPollingChanges(
      [record("changed-twice", 'W/"9"', "2025-01-01T08:00:00Z", CURSOR)],
      CURSOR,
      ['W/"1"'],
      BOTH
    );

    expect(ids(plan.updated)).toEqual(["changed-twice"]);
    expect(plan.nextState).toEqual({ lastPolledAt: CURSOR, boundaryEtags: ['W/"1"', 'W/"9"'] });
  });

  test("delivers a record at the cursor that carries no etag, instead of skipping it", () => {
    const plan = planPollingChanges(
      [record("no-etag", undefined, "2025-01-01T08:00:00Z", CURSOR)],
      CURSOR,
      ['W/"1"'],
      BOTH
    );

    expect(ids(plan.updated)).toEqual(["no-etag"]);
    expect(plan.nextState).toEqual({ lastPolledAt: CURSOR, boundaryEtags: ['W/"1"'] });
  });

  test("replaces the boundary etags when the cursor advances", () => {
    const plan = planPollingChanges(
      [
        record("delivered", 'W/"1"', "2025-01-01T08:00:00Z", CURSOR),
        record("earlier", 'W/"2"', "2025-01-01T08:00:00Z", "2025-05-12T09:00:03Z"),
        record("newest-a", 'W/"3"', "2025-05-12T09:00:05Z", "2025-05-12T09:00:05Z"),
        record("newest-b", 'W/"4"', "2025-01-01T08:00:00Z", "2025-05-12T09:00:05Z"),
      ],
      CURSOR,
      ['W/"1"'],
      BOTH
    );

    expect(ids(plan.created)).toEqual(["newest-a"]);
    expect(ids(plan.updated)).toEqual(["earlier", "newest-b"]);
    expect(plan.nextState).toEqual({
      lastPolledAt: "2025-05-12T09:00:05Z",
      boundaryEtags: ['W/"3"', 'W/"4"'],
    });
  });

  test("labels a record created in the cursor's second and modified later as updated", () => {
    const plan = planPollingChanges(
      [record("seen-as-created", 'W/"5"', CURSOR, "2025-05-12T09:00:05Z")],
      CURSOR,
      ['W/"1"'],
      BOTH
    );

    expect(ids(plan.created)).toEqual([]);
    expect(ids(plan.updated)).toEqual(["seen-as-created"]);
  });

  test("neither delivers a record below the cursor nor moves the cursor backward", () => {
    const plan = planPollingChanges(
      [record("older", 'W/"0"', "2025-01-01T08:00:00Z", "2025-05-12T08:59:59Z")],
      CURSOR,
      ['W/"1"'],
      BOTH
    );

    expect(ids(plan.created)).toEqual([]);
    expect(ids(plan.updated)).toEqual([]);
    expect(plan.nextState).toEqual({ lastPolledAt: CURSOR, boundaryEtags: ['W/"1"'] });
  });

  test("leaves out the kinds that are switched off, and still remembers what it read", () => {
    const plan = planPollingChanges(
      [
        record("new", 'W/"3"', "2025-05-12T09:00:05Z", "2025-05-12T09:00:05Z"),
        record("changed", 'W/"4"', "2025-01-01T08:00:00Z", "2025-05-12T09:00:05Z"),
      ],
      CURSOR,
      [],
      { created: false, updated: true }
    );

    expect(ids(plan.created)).toEqual([]);
    expect(ids(plan.updated)).toEqual(["changed"]);
    expect(plan.nextState).toEqual({
      lastPolledAt: "2025-05-12T09:00:05Z",
      boundaryEtags: ['W/"3"', 'W/"4"'],
    });
  });

  test("keeps the cursor and its etags when nothing came back", () => {
    expect(planPollingChanges([], CURSOR, ['W/"1"'], BOTH)).toEqual({
      created: [],
      updated: [],
      nextState: { lastPolledAt: CURSOR, boundaryEtags: ['W/"1"'] },
    });
  });

  test("reads timestamps given as ISO strings", () => {
    const plan = planPollingChanges(
      [
        {
          "@odata.etag": 'W/"6"',
          accountid: "from-strings",
          createdon: "2025-05-12T09:00:05Z",
          modifiedon: "2025-05-12T09:00:05Z",
        },
      ],
      CURSOR,
      [],
      BOTH
    );

    expect(ids(plan.created)).toEqual(["from-strings"]);
    expect(plan.nextState).toEqual({
      lastPolledAt: "2025-05-12T09:00:05Z",
      boundaryEtags: ['W/"6"'],
    });
  });

  test("delivers a record with no modifiedon as updated and leaves the cursor where it was", () => {
    const plan = planPollingChanges(
      [{ "@odata.etag": 'W/"7"', accountid: "no-modifiedon", createdon: "", modifiedon: "" }],
      CURSOR,
      ['W/"1"'],
      BOTH
    );

    expect(ids(plan.updated)).toEqual(["no-modifiedon"]);
    expect(plan.nextState).toEqual({ lastPolledAt: CURSOR, boundaryEtags: ['W/"1"'] });
  });

  test("keeps milliseconds in the cursor when the newest timestamp has them", () => {
    const plan = planPollingChanges(
      [
        {
          "@odata.etag": 'W/"8"',
          accountid: "with-millis",
          createdon: "2025-01-01T08:00:00Z",
          modifiedon: "2025-05-12T09:00:05.250Z",
        },
      ],
      CURSOR,
      [],
      BOTH
    );

    expect(plan.nextState.lastPolledAt).toBe("2025-05-12T09:00:05.250Z");
  });
});
