import { getAlertsExamplePayload } from "../examplePayloads";
import type { FalconPolledRecord } from "../types";
import {
  advanceWatermark,
  buildWatermarkFilter,
  isLaterTimestamp,
} from "./watermark";

const alertExample = getAlertsExamplePayload.data.resources[0] as Record<
  string,
  string
>;

const alert = (compositeId: string, updatedTimestamp: string) => ({
  ...alertExample,
  composite_id: compositeId,
  updated_timestamp: updatedTimestamp,
});

describe("buildWatermarkFilter", () => {
  const filterOptions = {
    timestampField: "updated_timestamp",
    watermark: "2026-08-31T08:00:00Z",
    horizon: "2026-08-31T11:58:00.000Z",
  };

  test("bounds an inclusive range by the horizon and appends the user filter", () => {
    expect(
      buildWatermarkFilter(
        { ...filterOptions, userFilter: "severity:>=70" },
        ">=",
      ),
    ).toBe(
      "updated_timestamp:>='2026-08-31T08:00:00Z'+updated_timestamp:<='2026-08-31T11:58:00.000Z'+(severity:>=70)",
    );
  });

  test("reads strictly past the watermark with the exclusive form", () => {
    expect(buildWatermarkFilter(filterOptions, ">")).toBe(
      "updated_timestamp:>'2026-08-31T08:00:00Z'+updated_timestamp:<='2026-08-31T11:58:00.000Z'",
    );
  });

  test("matches the watermark exactly for the tie group", () => {
    expect(buildWatermarkFilter(filterOptions, "=")).toBe(
      "updated_timestamp:'2026-08-31T08:00:00Z'",
    );
  });
});

describe("isLaterTimestamp", () => {
  test("compares chronologically across mixed precision", () => {
    expect(
      isLaterTimestamp("2026-08-31T08:02:19.500Z", "2026-08-31T08:02:19Z"),
    ).toBe(true);
    expect(
      isLaterTimestamp("2026-08-31T08:02:19Z", "2026-08-31T08:02:19.500Z"),
    ).toBe(false);
  });

  test("reports equal instants as not later", () => {
    expect(
      isLaterTimestamp("2026-08-31T08:02:19Z", "2026-08-31T08:02:19Z"),
    ).toBe(false);
  });

  test("falls back to string order when a value is unparseable", () => {
    expect(isLaterTimestamp("b", "a")).toBe(true);
    expect(isLaterTimestamp("a", "b")).toBe(false);
  });
});

describe("advanceWatermark", () => {
  const advanceOptions = (watermark: string, boundaryIds: string[] = []) => ({
    timestampField: "updated_timestamp",
    idField: "composite_id",
    watermark,
    boundaryIds: new Set(boundaryIds),
  });

  test("takes the newest timestamp and the identifiers sitting on it", () => {
    const result = advanceWatermark(
      [
        alert("alert-a", "2026-08-31T08:02:19Z"),
        alert("alert-b", "2026-08-31T08:04:00Z"),
        alert("alert-c", "2026-08-31T08:04:00Z"),
      ],
      advanceOptions("2026-08-31T08:00:00Z"),
    );

    expect(result.watermark).toBe("2026-08-31T08:04:00Z");
    expect(result.boundaryIds).toEqual(["alert-b", "alert-c"]);
  });

  test("unions the prior boundary identifiers when the watermark did not move", () => {
    const result = advanceWatermark(
      [alert("alert-c", "2026-08-31T08:04:00Z")],
      advanceOptions("2026-08-31T08:04:00Z", ["alert-a", "alert-b"]),
    );

    expect(result.watermark).toBe("2026-08-31T08:04:00Z");
    expect(result.boundaryIds).toEqual(["alert-a", "alert-b", "alert-c"]);
  });

  test("replaces the prior boundary identifiers when the watermark moved", () => {
    const result = advanceWatermark(
      [alert("alert-c", "2026-08-31T09:00:00Z")],
      advanceOptions("2026-08-31T08:04:00Z", ["alert-a", "alert-b"]),
    );

    expect(result.boundaryIds).toEqual(["alert-c"]);
  });

  test("never moves the watermark backward", () => {
    const result = advanceWatermark(
      [alert("alert-a", "2026-08-31T07:59:59Z")],
      advanceOptions("2026-08-31T08:00:00Z", ["alert-z"]),
    );

    expect(result.watermark).toBe("2026-08-31T08:00:00Z");
    expect(result.boundaryIds).toEqual(["alert-z"]);
  });

  test("records a boundary identifier whose timestamp differs from the watermark only in precision", () => {
    const result = advanceWatermark(
      [alert("alert-a", "2026-08-31T08:00:00Z")],
      advanceOptions("2026-08-31T08:00:00.000Z"),
    );

    expect(result.watermark).toBe("2026-08-31T08:00:00.000Z");
    expect(result.boundaryIds).toEqual(["alert-a"]);
  });

  test("keeps the supplied watermark when no record carries a timestamp value", () => {
    const record = { composite_id: "alert-a" } as FalconPolledRecord;

    const result = advanceWatermark(
      [record],
      advanceOptions("2026-08-31T08:04:00Z", ["alert-z"]),
    );

    expect(result.watermark).toBe("2026-08-31T08:04:00Z");
    expect(result.boundaryIds).toEqual(["alert-z"]);
  });
});
