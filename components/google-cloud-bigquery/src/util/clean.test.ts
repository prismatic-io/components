import {
  cleanDatasetId,
  cleanString,
  cleanTableId,
  jsonInputClean,
  lookBackDateClean,
  valueListInputClean,
} from "./clean";

describe("cleanString", () => {
  it("returns a non-empty string as-is", () => {
    expect(cleanString("hello")).toBe("hello");
  });

  it("returns undefined for an empty string", () => {
    expect(cleanString("")).toBeUndefined();
  });

  it("returns undefined for null", () => {
    expect(cleanString(null)).toBeUndefined();
  });

  it("returns undefined for undefined", () => {
    expect(cleanString(undefined)).toBeUndefined();
  });

  it("coerces a number to string", () => {
    expect(cleanString(42)).toBe("42");
  });
});

describe("jsonInputClean", () => {
  it("parses a valid JSON string into an object", () => {
    expect(jsonInputClean('{"key":"value"}')).toEqual({ key: "value" });
  });

  it("parses a valid JSON array string", () => {
    expect(jsonInputClean("[1,2,3]")).toEqual([1, 2, 3]);
  });

  it("returns undefined for an empty string", () => {
    expect(jsonInputClean("")).toBeUndefined();
  });

  it("returns undefined for a whitespace-only string", () => {
    expect(jsonInputClean("   ")).toBeUndefined();
  });

  it("passes an object through as-is", () => {
    const obj = { a: 1 };
    expect(jsonInputClean(obj)).toBe(obj);
  });

  it("passes an array through as-is", () => {
    const arr = [1, 2];
    expect(jsonInputClean(arr)).toBe(arr);
  });

  it("returns undefined for null", () => {
    expect(jsonInputClean(null)).toBeUndefined();
  });

  it("returns undefined for undefined", () => {
    expect(jsonInputClean(undefined)).toBeUndefined();
  });

  it("throws on invalid JSON string", () => {
    expect(() => jsonInputClean("{bad json}")).toThrow();
  });
});

describe("valueListInputClean", () => {
  it("returns a non-empty array as-is", () => {
    expect(valueListInputClean(["a", "b"])).toEqual(["a", "b"]);
  });

  it("returns undefined for an empty array", () => {
    expect(valueListInputClean([])).toBeUndefined();
  });

  it("returns undefined for the sentinel value", () => {
    expect(valueListInputClean(["000xxx"])).toBeUndefined();
  });

  it("returns undefined for a non-array", () => {
    expect(valueListInputClean("string")).toBeUndefined();
  });

  it("returns undefined for null", () => {
    expect(valueListInputClean(null)).toBeUndefined();
  });
});

describe("cleanDatasetId", () => {
  it("extracts datasetId from composite projectId:datasetId", () => {
    expect(cleanDatasetId("my-project:my_dataset")).toBe("my_dataset");
  });

  it("returns a plain dataset ID as-is", () => {
    expect(cleanDatasetId("my_dataset")).toBe("my_dataset");
  });

  it("handles multiple colons by taking the last segment", () => {
    expect(cleanDatasetId("org:project:dataset")).toBe("dataset");
  });

  it("returns undefined for empty string", () => {
    expect(cleanDatasetId("")).toBeUndefined();
  });

  it("returns undefined for undefined", () => {
    expect(cleanDatasetId(undefined)).toBeUndefined();
  });
});

describe("cleanTableId", () => {
  it("extracts tableId from composite projectId:datasetId.tableId", () => {
    expect(cleanTableId("my-project:my_dataset.my_table")).toBe("my_table");
  });

  it("returns a plain table ID as-is", () => {
    expect(cleanTableId("my_table")).toBe("my_table");
  });

  it("handles multiple dots by taking the last segment", () => {
    expect(cleanTableId("project:dataset.schema.table")).toBe("table");
  });

  it("returns undefined for empty string", () => {
    expect(cleanTableId("")).toBeUndefined();
  });

  it("returns undefined for undefined", () => {
    expect(cleanTableId(undefined)).toBeUndefined();
  });
});

describe("lookBackDateClean", () => {
  it("returns an ISO string for a valid date", () => {
    expect(lookBackDateClean("2025-01-15")).toBe("2025-01-15T00:00:00.000Z");
  });

  it("returns empty string for undefined", () => {
    expect(lookBackDateClean(undefined)).toBe("");
  });

  it("returns empty string for null", () => {
    expect(lookBackDateClean(null)).toBe("");
  });

  it("returns empty string for an empty string", () => {
    expect(lookBackDateClean("")).toBe("");
  });

  it("returns empty string for whitespace", () => {
    expect(lookBackDateClean("   ")).toBe("");
  });

  it("throws on an invalid format", () => {
    expect(() => lookBackDateClean("01-15-2025")).toThrow("YYYY-MM-DD format");
  });

  it("throws on an invalid calendar date", () => {
    expect(() => lookBackDateClean("2025-02-30")).toThrow("YYYY-MM-DD format");
  });

  it("throws on a future date", () => {
    expect(() => lookBackDateClean("2099-01-01")).toThrow("future date");
  });

  it("throws on a non-string non-null value", () => {
    expect(() => lookBackDateClean(12345)).toThrow("YYYY-MM-DD format");
  });
});
