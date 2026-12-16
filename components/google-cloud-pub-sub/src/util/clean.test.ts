import { describe, expect, test } from "vitest";
import { jsonInputClean, toOptionalString } from "./clean";

describe("jsonInputClean", () => {
  test("parses a valid JSON string into an object", () => {
    expect(jsonInputClean('{"bucket":"my-bucket","maxBytes":"1000"}')).toEqual({
      bucket: "my-bucket",
      maxBytes: "1000",
    });
  });

  test("parses a JSON string surrounded by whitespace", () => {
    expect(jsonInputClean('  ["a","b"]  ')).toEqual(["a", "b"]);
  });

  test("throws on an invalid JSON string", () => {
    expect(() => jsonInputClean("{bucket:")).toThrow(SyntaxError);
  });

  test("returns undefined for an empty or whitespace-only string", () => {
    expect(jsonInputClean("")).toBeUndefined();
    expect(jsonInputClean("   ")).toBeUndefined();
  });

  test("returns undefined for null and undefined", () => {
    expect(jsonInputClean(null)).toBeUndefined();
    expect(jsonInputClean(undefined)).toBeUndefined();
  });

  test("returns an object or array input as-is", () => {
    const objectValue = { bucket: "my-bucket" };
    const arrayValue = [{ key: "a" }];
    expect(jsonInputClean(objectValue)).toBe(objectValue);
    expect(jsonInputClean(arrayValue)).toBe(arrayValue);
  });

  test("returns a non-string primitive parsed from its text form", () => {
    expect(jsonInputClean(42)).toBe(42);
    expect(jsonInputClean(true)).toBe(true);
  });
});

describe("toOptionalString", () => {
  test("returns the string for a filled value", () => {
    expect(toOptionalString("https://example.com/push-endpoint")).toBe(
      "https://example.com/push-endpoint",
    );
  });

  test("returns undefined for a blank value", () => {
    expect(toOptionalString("")).toBeUndefined();
    expect(toOptionalString(undefined)).toBeUndefined();
    expect(toOptionalString(null)).toBeUndefined();
  });
});
