import { describe, expect, test } from "vitest";
import { odataLiteral } from "./odata";

describe("odataLiteral", () => {
  test("leaves a plain identifier as it is", () => {
    expect(odataLiteral("ba1cba0177854a6091865452e017742b")).toBe(
      "ba1cba0177854a6091865452e017742b",
    );
  });

  test("doubles a single quote so it does not end the quoted literal", () => {
    expect(odataLiteral("O'Brien")).toBe("O''Brien");
  });

  test("percent-encodes the characters that would end the path", () => {
    expect(odataLiteral("O'Brien #1?")).toBe("O''Brien%20%231%3F");
    expect(odataLiteral("a/b")).toBe("a%2Fb");
  });
});
