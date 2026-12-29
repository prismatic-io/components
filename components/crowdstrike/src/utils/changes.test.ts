import { getAlertsExamplePayload } from "../examplePayloads";
import { countEmitted, splitFalconChanges } from "./changes";

const alertExample = getAlertsExamplePayload.data.resources[0] as Record<
  string,
  string
>;

const alert = (compositeId: string, updatedTimestamp: string) => ({
  ...alertExample,
  composite_id: compositeId,
  updated_timestamp: updatedTimestamp,
});

describe("countEmitted", () => {
  test("counts both arrays and treats a suppressed one as empty", () => {
    expect(
      countEmitted({ createdRecords: [alertExample], updatedRecords: [] }),
    ).toBe(1);
    expect(countEmitted({ updatedRecords: [alertExample, alertExample] })).toBe(
      2,
    );
    expect(countEmitted({})).toBe(0);
  });
});

describe("splitFalconChanges", () => {
  const splitOptions = (
    watermark: string,
    boundaryIds: Set<string> = new Set<string>(),
  ) => ({
    createdField: "created_timestamp",
    watermark,
    idField: "composite_id",
    boundaryIds,
    showNewRecords: true,
    showUpdatedRecords: true,
  });

  test("never reports a record already emitted at the watermark as created again", () => {
    const record = {
      ...alert("alert-boundary", "2026-08-31T08:03:00Z"),
      created_timestamp: "2026-08-31T08:02:19Z",
    };

    const changes = splitFalconChanges(
      [record],
      splitOptions("2026-08-31T08:02:19Z", new Set(["alert-boundary"])),
    );

    expect(changes.createdRecords).toEqual([]);
    expect(changes.updatedRecords).toEqual([record]);
  });

  test("classifies a whole-second creation inside the watermark's second as created", () => {
    const record = {
      ...alertExample,
      created_timestamp: "2026-08-31T08:02:19Z",
    };

    const changes = splitFalconChanges(
      [record],
      splitOptions("2026-08-31T08:02:19.500Z"),
    );

    expect(changes.createdRecords).toEqual([record]);
    expect(changes.updatedRecords).toEqual([]);
  });

  test("classifies a strictly earlier creation as updated", () => {
    const record = {
      ...alertExample,
      created_timestamp: "2026-08-31T08:02:18Z",
    };

    const changes = splitFalconChanges(
      [record],
      splitOptions("2026-08-31T08:02:19.500Z"),
    );

    expect(changes.updatedRecords).toEqual([record]);
    expect(changes.createdRecords).toEqual([]);
  });

  test("reports a record with no creation timestamp as updated rather than dropping it", () => {
    const { created_timestamp: _dropped, ...record } = alertExample;

    const changes = splitFalconChanges(
      [record],
      splitOptions("2026-08-31T08:00:00Z"),
    );

    expect(changes.updatedRecords).toEqual([record]);
    expect(changes.createdRecords).toEqual([]);
  });

  test("reports a record with an unparseable creation timestamp as updated", () => {
    const record = { ...alertExample, created_timestamp: "not a timestamp" };

    const changes = splitFalconChanges(
      [record],
      splitOptions("2026-08-31T08:00:00Z"),
    );

    expect(changes.updatedRecords).toEqual([record]);
  });

  test("omits createdRecords entirely when new records are suppressed", () => {
    const changes = splitFalconChanges([alertExample], {
      ...splitOptions("2026-08-30T00:00:00Z"),
      showNewRecords: false,
    });

    expect(changes).not.toHaveProperty("createdRecords");
    expect(changes.updatedRecords).toBeDefined();
  });

  test("omits updatedRecords entirely when updated records are suppressed", () => {
    const changes = splitFalconChanges([alertExample], {
      ...splitOptions("2026-08-30T00:00:00Z"),
      showUpdatedRecords: false,
    });

    expect(changes).not.toHaveProperty("updatedRecords");
    expect(changes.createdRecords).toBeDefined();
  });
});
