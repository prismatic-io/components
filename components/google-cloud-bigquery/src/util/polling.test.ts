import type { BigQueryJobRecord } from "../types";
import { getJobCreationMs } from "./polling";

describe("getJobCreationMs", () => {
  it("returns epoch ms from a valid creationTime string", () => {
    const job: BigQueryJobRecord = {
      statistics: { creationTime: "1640995200000" },
    };
    expect(getJobCreationMs(job)).toBe(1640995200000);
  });

  it("returns null when statistics is missing", () => {
    const job: BigQueryJobRecord = {};
    expect(getJobCreationMs(job)).toBeNull();
  });

  it("returns null when creationTime is missing", () => {
    const job: BigQueryJobRecord = { statistics: {} };
    expect(getJobCreationMs(job)).toBeNull();
  });

  it("returns null when creationTime is not a string", () => {
    const job = {
      statistics: { creationTime: 12345 },
    } as unknown as BigQueryJobRecord;
    expect(getJobCreationMs(job)).toBeNull();
  });

  it("returns null for a non-numeric string", () => {
    const job: BigQueryJobRecord = {
      statistics: { creationTime: "not-a-number" },
    };
    expect(getJobCreationMs(job)).toBeNull();
  });

  it("returns null for Infinity string", () => {
    const job: BigQueryJobRecord = {
      statistics: { creationTime: "Infinity" },
    };
    expect(getJobCreationMs(job)).toBeNull();
  });
});
