import { cleanBoolean, cleanNumber, cleanObject, cleanString } from "./clean";

describe("cleanString", () => {
  it("returns the value as a string", () => {
    expect(cleanString("Blue Sun")).toBe("Blue Sun");
  });

  it("returns undefined for a blank or absent value", () => {
    expect(cleanString("")).toBeUndefined();
    expect(cleanString(undefined)).toBeUndefined();
    expect(cleanString(null)).toBeUndefined();
  });

  it("returns undefined for a whitespace-only value", () => {
    expect(cleanString("  ")).toBeUndefined();
  });

  it("returns a number as a string", () => {
    expect(cleanString(1719492777)).toBe("1719492777");
  });

  it("keeps the spaces around a value that is not blank", () => {
    expect(cleanString(" Ada ")).toBe(" Ada ");
  });
});

describe("cleanBoolean", () => {
  it("converts true and false values", () => {
    expect(cleanBoolean("true")).toBe(true);
    expect(cleanBoolean(true)).toBe(true);
    expect(cleanBoolean("false")).toBe(false);
    expect(cleanBoolean(false)).toBe(false);
  });

  it("returns undefined for a blank or absent value", () => {
    expect(cleanBoolean("")).toBeUndefined();
    expect(cleanBoolean("  ")).toBeUndefined();
    expect(cleanBoolean(undefined)).toBeUndefined();
  });
});

describe("cleanNumber", () => {
  it("converts a numeric string to a number", () => {
    expect(cleanNumber("49")).toBe(49);
    expect(cleanNumber(" 7 ")).toBe(7);
  });

  it("keeps zero rather than treating it as blank", () => {
    expect(cleanNumber("0")).toBe(0);
    expect(cleanNumber(0)).toBe(0);
  });

  it("returns undefined for a blank or absent value", () => {
    expect(cleanNumber("")).toBeUndefined();
    expect(cleanNumber("   ")).toBeUndefined();
    expect(cleanNumber(undefined)).toBeUndefined();
  });

  it("throws on a value that is not a number", () => {
    expect(() => cleanNumber("abc")).toThrow("cannot be coerced to a number");
  });
});

describe("cleanObject", () => {
  it("parses a JSON string into an object", () => {
    expect(cleanObject('{"_default_title_":"example"}')).toEqual({
      _default_title_: "example",
    });
  });

  it("returns an object unchanged", () => {
    const value = { _default_title_: "example" };

    expect(cleanObject(value)).toEqual(value);
  });

  it("returns undefined for a blank or absent value", () => {
    expect(cleanObject("")).toBeUndefined();
    expect(cleanObject(undefined)).toBeUndefined();
  });

  it("returns undefined for a whitespace-only value", () => {
    expect(cleanObject("  ")).toBeUndefined();
  });

  it("throws on a string that is not valid JSON", () => {
    expect(() => cleanObject("not json")).toThrow("Expected valid JSON");
    expect(() => cleanObject('{"a": 1,}')).toThrow("Expected valid JSON");
  });
});
