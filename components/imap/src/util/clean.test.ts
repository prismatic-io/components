import { describe, test, expect } from "vitest";
import { lookBackDateClean, toOptionalObject, toOptionalString } from "./clean";

describe("toOptionalString", () => {
  test("returns undefined for an empty value", () => {
    expect(toOptionalString("")).toBeUndefined();
    expect(toOptionalString(undefined)).toBeUndefined();
  });

  test("returns a non-empty value as a string", () => {
    expect(toOptionalString("sender@example.com")).toBe("sender@example.com");
  });
});

describe("toOptionalObject", () => {
  test("returns undefined for an empty value", () => {
    expect(toOptionalObject("")).toBeUndefined();
    expect(toOptionalObject(undefined)).toBeUndefined();
  });

  test("parses a JSON object string", () => {
    expect(toOptionalObject('{"subject":"report","seen":false}')).toEqual({
      subject: "report",
      seen: false,
    });
  });

  test("passes an object through", () => {
    expect(toOptionalObject({ subject: "report" })).toEqual({
      subject: "report",
    });
  });

  test("returns text that is not JSON unchanged", () => {
    expect(toOptionalObject("not json")).toBe("not json");
  });
});

describe("lookBackDateClean", () => {
  test("returns empty string for empty input", () => {
    expect(lookBackDateClean("")).toBe("");
    expect(lookBackDateClean("  ")).toBe("");
    expect(lookBackDateClean(undefined)).toBe("");
  });

  test("returns valid YYYY-MM-DD date unchanged", () => {
    expect(lookBackDateClean("2026-01-15")).toBe("2026-01-15");
  });

  test("trims whitespace", () => {
    expect(lookBackDateClean("  2026-01-15  ")).toBe("2026-01-15");
  });

  test("throws on invalid format", () => {
    expect(() => lookBackDateClean("01-15-2026")).toThrow("YYYY-MM-DD format");
    expect(() => lookBackDateClean("2026/01/15")).toThrow("YYYY-MM-DD format");
    expect(() => lookBackDateClean("not-a-date")).toThrow("YYYY-MM-DD format");
  });

  test("throws on invalid calendar date", () => {
    expect(() => lookBackDateClean("2026-02-30")).toThrow(
      "not a valid calendar date",
    );
    expect(() => lookBackDateClean("2026-13-01")).toThrow(
      "not a valid calendar date",
    );
  });

  test("throws on future date", () => {
    expect(() => lookBackDateClean("2099-01-01")).toThrow(
      "cannot be a future date",
    );
  });
});
