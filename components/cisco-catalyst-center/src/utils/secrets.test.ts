import { describe, expect, test } from "vitest";
import { secretsMatch } from "./secrets";

describe("secretsMatch", () => {
  test("returns true for identical secrets", () => {
    expect(secretsMatch("s3cur3-w3bh00k-t0k3n", "s3cur3-w3bh00k-t0k3n")).toBe(
      true,
    );
  });

  test("returns false for same-length secrets that differ", () => {
    expect(secretsMatch("s3cur3-w3bh00k-t0k3n", "s3cur3-w3bh00k-t0k3N")).toBe(
      false,
    );
  });

  test("returns false rather than throwing when the lengths differ", () => {
    expect(() => secretsMatch("short", "a-much-longer-secret")).not.toThrow();
    expect(secretsMatch("short", "a-much-longer-secret")).toBe(false);
    expect(secretsMatch("a-much-longer-secret", "short")).toBe(false);
  });

  test("returns false when one secret is a prefix of the other", () => {
    expect(secretsMatch("s3cur3", "s3cur3-w3bh00k-t0k3n")).toBe(false);
    expect(secretsMatch("s3cur3-w3bh00k-t0k3n", "s3cur3")).toBe(false);
  });

  test("returns false when only one side is empty", () => {
    expect(secretsMatch("", "expected")).toBe(false);
    expect(secretsMatch("received", "")).toBe(false);
  });

  test("returns true for two empty secrets", () => {
    expect(secretsMatch("", "")).toBe(true);
  });

  test("compares by bytes, so multi-byte characters of equal length match", () => {
    expect(secretsMatch("tökén", "tökén")).toBe(true);
    expect(secretsMatch("tökén", "token")).toBe(false);
  });
});
