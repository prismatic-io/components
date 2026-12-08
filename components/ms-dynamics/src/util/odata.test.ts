import { describe, expect, test } from "vitest";
import { escapeODataLiteral } from "./odata";

describe("escapeODataLiteral", () => {
  test("returns a value without quotes unchanged", () => {
    expect(escapeODataLiteral("account")).toBe("account");
  });

  test("doubles every single quote", () => {
    expect(escapeODataLiteral("o'brien's")).toBe("o''brien''s");
  });

  test("returns an empty string unchanged", () => {
    expect(escapeODataLiteral("")).toBe("");
  });
});
