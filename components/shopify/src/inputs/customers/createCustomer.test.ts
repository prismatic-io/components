import { metafields } from "./common";

type Clean = (value: unknown) => unknown;
const cleanMetafields = metafields.clean as Clean;

describe("Create Customer metafields (Additional Fields)", () => {
  test("a blank value is left out so the customer is created without metafields", () => {
    expect(cleanMetafields(undefined)).toBeUndefined();
    expect(cleanMetafields("")).toBeUndefined();
  });

  test("keeps every metafield of a JSON array", () => {
    const value = [
      { key: "myKey", value: "myValue", type: "single_line_text_field", namespace: "global" },
    ];
    expect(cleanMetafields(JSON.stringify(value))).toEqual(value);
  });

  test("rejects JSON that is not an array", () => {
    expect(() => cleanMetafields('{"key":"myKey"}')).toThrow("Invalid array for Metafields input.");
  });
});
