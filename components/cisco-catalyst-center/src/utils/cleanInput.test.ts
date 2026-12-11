import { afterEach, describe, expect, test, vi } from "vitest";
import {
  asOptionalStringArray,
  asStringArray,
  cleanNumber,
  cleanString,
  cleanTrueOrUndefined,
  lookBackDateClean,
  requireNonEmptyList,
} from "./cleanInput";

describe("cleanString", () => {
  test("coerces a value to a string", () => {
    expect(cleanString("border-router-01")).toBe("border-router-01");
    expect(cleanString(42)).toBe("42");
  });

  test("returns undefined for an empty or absent value", () => {
    expect(cleanString("")).toBeUndefined();
    expect(cleanString(undefined)).toBeUndefined();
    expect(cleanString(null)).toBeUndefined();
  });

  test("keeps false and zero, which are values rather than blanks", () => {
    expect(cleanString(false)).toBe("false");
    expect(cleanString(0)).toBe("0");
  });
});

describe("cleanNumber", () => {
  test("coerces a numeric string to a number", () => {
    expect(cleanNumber("500")).toBe(500);
    expect(cleanNumber("37.418")).toBe(37.418);
    expect(cleanNumber("-121.9298")).toBe(-121.9298);
  });

  test("preserves an explicit zero", () => {
    expect(cleanNumber(0)).toBe(0);
    expect(cleanNumber("0")).toBe(0);
  });

  test("returns undefined for an empty or absent value", () => {
    expect(cleanNumber("")).toBeUndefined();
    expect(cleanNumber(undefined)).toBeUndefined();
    expect(cleanNumber(null)).toBeUndefined();
  });

  test("throws on a value that is not a number", () => {
    expect(() => cleanNumber("not-a-number")).toThrow();
  });
});

describe("asStringArray", () => {
  test("coerces every entry to a string", () => {
    expect(asStringArray(["10.10.20.51", 42])).toEqual(["10.10.20.51", "42"]);
  });

  test("returns an empty array for an empty list", () => {
    expect(asStringArray([])).toEqual([]);
  });

  test("returns an empty array for a non-array value", () => {
    expect(asStringArray(undefined)).toEqual([]);
    expect(asStringArray("10.10.20.51")).toEqual([]);
  });
});

describe("cleanTrueOrUndefined", () => {
  test("returns true for a checked flag", () => {
    expect(cleanTrueOrUndefined(true)).toBe(true);
    expect(cleanTrueOrUndefined("true")).toBe(true);
  });

  test("returns undefined for an unchecked or unset flag, so no filter is sent", () => {
    expect(cleanTrueOrUndefined(false)).toBeUndefined();
    expect(cleanTrueOrUndefined("false")).toBeUndefined();
    expect(cleanTrueOrUndefined(undefined)).toBeUndefined();
  });
});

describe("asOptionalStringArray", () => {
  test("coerces every entry to a string", () => {
    expect(asOptionalStringArray(["netadmin", 42])).toEqual(["netadmin", "42"]);
  });

  test("returns undefined for an empty list, so the key is not sent", () => {
    expect(asOptionalStringArray([])).toBeUndefined();
  });

  test("returns undefined for a non-array value", () => {
    expect(asOptionalStringArray(undefined)).toBeUndefined();
    expect(asOptionalStringArray("netadmin")).toBeUndefined();
  });
});

describe("lookBackDateClean", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  test("returns undefined for an empty or absent value", () => {
    expect(lookBackDateClean("")).toBeUndefined();
    expect(lookBackDateClean("   ")).toBeUndefined();
    expect(lookBackDateClean(undefined)).toBeUndefined();
    expect(lookBackDateClean(null)).toBeUndefined();
  });

  test("returns the start of the date in UTC as epoch milliseconds", () => {
    expect(lookBackDateClean("2026-01-01")).toBe(Date.UTC(2026, 0, 1));
    expect(lookBackDateClean(" 2026-01-01 ")).toBe(Date.UTC(2026, 0, 1));
  });

  test("accepts today", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.UTC(2026, 5, 15, 12));

    expect(lookBackDateClean("2026-06-15")).toBe(Date.UTC(2026, 5, 15));
  });

  test("rejects a value that is not in YYYY-MM-DD format", () => {
    for (const value of ["2026/01/01", "01-01-2026", "2026-1-1", "yesterday"]) {
      expect(() => lookBackDateClean(value)).toThrow(
        "Look-back Date must be a date in YYYY-MM-DD format.",
      );
    }
  });

  test("rejects a date that does not exist on the calendar", () => {
    expect(() => lookBackDateClean("2026-02-31")).toThrow(
      "Look-back Date must be a date in YYYY-MM-DD format.",
    );
  });

  test("rejects a future date", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.UTC(2026, 5, 15, 12));

    expect(() => lookBackDateClean("2026-06-16")).toThrow(
      "Look-back Date cannot be a future date.",
    );
  });
});

describe("requireNonEmptyList", () => {
  test("returns a filled list as it is", () => {
    const list = ["device-1", "device-2"];
    expect(requireNonEmptyList(list, "Device IDs")).toBe(list);
  });

  test("throws naming the input for an empty list", () => {
    expect(() => requireNonEmptyList([], "Device IDs")).toThrow(
      "Device IDs must contain at least one value.",
    );
  });

  test("throws for an absent list", () => {
    expect(() => requireNonEmptyList(undefined, "Commands")).toThrow(
      "Commands must contain at least one value.",
    );
  });
});
