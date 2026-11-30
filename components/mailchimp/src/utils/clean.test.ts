import { toKeyValueObject, toOptionalNumber, toOptionalString } from "./clean";

describe("toOptionalString (optional text input clean)", () => {
  test("returns the value as a string", () => {
    expect(toOptionalString("Acme Corporation")).toBe("Acme Corporation");
  });

  test("returns undefined for an empty or absent value", () => {
    expect(toOptionalString("")).toBeUndefined();
    expect(toOptionalString(undefined)).toBeUndefined();
  });
});

describe("toOptionalNumber (Result Count and Offset clean)", () => {
  test("converts a numeric string to a number", () => {
    expect(toOptionalNumber("50")).toBe(50);
  });

  test("converts the string zero to 0", () => {
    expect(toOptionalNumber("0")).toBe(0);
  });

  test("returns undefined for an empty or absent value", () => {
    expect(toOptionalNumber("")).toBeUndefined();
    expect(toOptionalNumber(undefined)).toBeUndefined();
  });
});

describe("toKeyValueObject (Merge Fields and Interests clean)", () => {
  test("turns a key/value list into an object", () => {
    expect(
      toKeyValueObject([
        { key: "FNAME", value: "Jane" },
        { key: "LNAME", value: "Doe" },
      ]),
    ).toEqual({ FNAME: "Jane", LNAME: "Doe" });
  });

  test("returns an empty object for an empty or absent value", () => {
    expect(toKeyValueObject([])).toEqual({});
    expect(toKeyValueObject(undefined)).toEqual({});
  });
});
