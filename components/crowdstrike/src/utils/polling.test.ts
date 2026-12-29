import { getAlertsExamplePayload } from "../examplePayloads";
import { resolveFalconRecordChanges, resolvePageLimit } from "./polling";

const alertExample = getAlertsExamplePayload.data.resources[0] as Record<
  string,
  string
>;

const alert = (compositeId: string, updatedTimestamp: string) => ({
  ...alertExample,
  composite_id: compositeId,
  updated_timestamp: updatedTimestamp,
});

describe("resolvePageLimit", () => {
  test("defaults to 100 records when Records Per Poll is empty", () => {
    expect(resolvePageLimit(undefined, false)).toBe(100);
  });

  test("holds a batching flow to the batched page cap", () => {
    expect(resolvePageLimit(500, true)).toBe(200);
    expect(resolvePageLimit(50, true)).toBe(50);
  });

  test("leaves the requested size alone when batching is off", () => {
    expect(resolvePageLimit(500, false)).toBe(500);
  });
});

describe("resolveFalconRecordChanges", () => {
  test("flattens the changes object into change-tagged items", () => {
    const created = alert("alert-created", "2026-08-31T08:02:19Z");
    const updated = alert("alert-updated", "2026-08-31T08:02:20Z");

    expect(
      resolveFalconRecordChanges({
        createdRecords: [created],
        updatedRecords: [updated],
      }),
    ).toEqual([
      { changeType: "created", record: created },
      { changeType: "updated", record: updated },
    ]);
  });

  test("flattens a changes object holding only createdRecords", () => {
    const created = alert("alert-created", "2026-08-31T08:02:19Z");

    expect(resolveFalconRecordChanges({ createdRecords: [created] })).toEqual([
      { changeType: "created", record: created },
    ]);
  });

  test("flattens a changes object holding only updatedRecords", () => {
    const updated = alert("alert-updated", "2026-08-31T08:02:20Z");

    expect(resolveFalconRecordChanges({ updatedRecords: [updated] })).toEqual([
      { changeType: "updated", record: updated },
    ]);
  });

  test("returns an empty list for an absent changes object", () => {
    expect(resolveFalconRecordChanges(undefined)).toEqual([]);
  });

  test("returns an empty list when both keys are suppressed", () => {
    expect(resolveFalconRecordChanges({})).toEqual([]);
  });
});
