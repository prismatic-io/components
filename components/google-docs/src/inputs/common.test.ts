import { cleanString } from "./common";

describe("cleanString", () => {
  test("returns the value as a string", () => {
    expect(cleanString("tag.5d8f")).toBe("tag.5d8f");
    expect(cleanString(42)).toBe("42");
  });

  test("returns undefined for a blank or missing value", () => {
    expect(cleanString("")).toBeUndefined();
    expect(cleanString(undefined)).toBeUndefined();
    expect(cleanString(null)).toBeUndefined();
  });
});
