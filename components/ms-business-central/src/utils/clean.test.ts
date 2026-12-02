import { describe, expect, test } from "vitest";
import { cleanBooleanInput, cleanNumberInput, cleanStringInput, lookBackDateClean } from "./clean";

describe("cleanStringInput", () => {
  test("returns a non-empty string unchanged, without trimming", () => {
    expect(cleanStringInput("startswith(displayName,'A')")).toBe("startswith(displayName,'A')");
    expect(cleanStringInput("  padded  ")).toBe("  padded  ");
  });

  test("converts a truthy non-string to a string", () => {
    expect(cleanStringInput(5)).toBe("5");
    expect(cleanStringInput(true)).toBe("true");
  });

  test("returns undefined for an empty string, undefined and null", () => {
    expect(cleanStringInput("")).toBeUndefined();
    expect(cleanStringInput(undefined)).toBeUndefined();
    expect(cleanStringInput(null)).toBeUndefined();
  });

  test('returns undefined for 0 and false, but keeps the strings "0" and "false" (current behavior)', () => {
    expect(cleanStringInput(0)).toBeUndefined();
    expect(cleanStringInput(false)).toBeUndefined();
    expect(cleanStringInput("0")).toBe("0");
    expect(cleanStringInput("false")).toBe("false");
  });

  test("keeps a whitespace-only string, which is truthy", () => {
    expect(cleanStringInput("   ")).toBe("   ");
  });
});

describe("cleanBooleanInput", () => {
  test('returns true for true and "true"', () => {
    expect(cleanBooleanInput(true)).toBe(true);
    expect(cleanBooleanInput("true")).toBe(true);
  });

  test("returns undefined for an empty string, undefined and null", () => {
    expect(cleanBooleanInput("")).toBeUndefined();
    expect(cleanBooleanInput(undefined)).toBeUndefined();
    expect(cleanBooleanInput(null)).toBeUndefined();
  });

  test("returns undefined for false and 0 (current behavior)", () => {
    expect(cleanBooleanInput(false)).toBeUndefined();
    expect(cleanBooleanInput(0)).toBeUndefined();
  });

  test('returns false for the string "false"', () => {
    expect(cleanBooleanInput("false")).toBe(false);
  });

  test('returns false for the string "no"', () => {
    expect(cleanBooleanInput("no")).toBe(false);
  });

  test('returns true for the string "0" and for an unrecognized word (current behavior)', () => {
    expect(cleanBooleanInput("0")).toBe(true);
    expect(cleanBooleanInput("abc")).toBe(true);
  });
});

describe("cleanNumberInput", () => {
  test("converts a numeric string or a number", () => {
    expect(cleanNumberInput("42")).toBe(42);
    expect(cleanNumberInput(7)).toBe(7);
  });

  test("returns undefined for an empty string, undefined and null", () => {
    expect(cleanNumberInput("")).toBeUndefined();
    expect(cleanNumberInput(undefined)).toBeUndefined();
    expect(cleanNumberInput(null)).toBeUndefined();
  });

  test('returns undefined for 0 and false, and 0 for the string "0" (current behavior)', () => {
    expect(cleanNumberInput(0)).toBeUndefined();
    expect(cleanNumberInput(false)).toBeUndefined();
    expect(cleanNumberInput("0")).toBe(0);
  });

  test('throws for a non-numeric string, including "false"', () => {
    expect(() => cleanNumberInput("false")).toThrow("cannot be coerced to a number");
    expect(() => cleanNumberInput("abc")).toThrow("cannot be coerced to a number");
  });
});

describe("lookBackDateClean paths not covered by pollChangesTrigger.test.ts", () => {
  test("returns an empty string for null", () => {
    expect(lookBackDateClean(null)).toBe("");
  });

  test("trims surrounding whitespace from a valid date", () => {
    expect(lookBackDateClean("  2026-01-01  ")).toBe("2026-01-01T00:00:00.000Z");
  });

  test("rejects a non-string value even when it reads as a date", () => {
    expect(() => lookBackDateClean(20260101)).toThrow(
      "Look-back Date must be a date in YYYY-MM-DD format. Received: 20260101",
    );
    expect(() => lookBackDateClean(new Date("2026-01-01T00:00:00Z"))).toThrow(
      "Look-back Date must be",
    );
  });
});
