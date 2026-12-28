import {
  cleanArrayCodeInput,
  cleanCodeInput,
  cleanCodeInputEmptyObject,
  cleanKeyValueListInput,
  cleanOptionalValueListInput,
  cleanPageLimit,
  cleanValueListInput,
  toArray,
} from ".";

describe("cleanCodeInputEmptyObject", () => {
  test("parses a JSON object string", () => {
    expect(cleanCodeInputEmptyObject('{"title":"Large"}', "Variant")).toEqual({ title: "Large" });
  });

  test("passes an object through unchanged", () => {
    expect(cleanCodeInputEmptyObject({ title: "Large" }, "Variant")).toEqual({ title: "Large" });
  });

  test.each([
    ["an empty string", ""],
    ["undefined", undefined],
    ["null", null],
  ])("returns an empty object for %s", (_, value) => {
    expect(cleanCodeInputEmptyObject(value, "Order Data")).toEqual({});
  });

  test("returns invalid JSON as the raw string", () => {
    expect(cleanCodeInputEmptyObject("{bad", "Order Data")).toBe("{bad");
  });

  test("returns a JSON array or scalar as parsed, not as an object", () => {
    expect(cleanCodeInputEmptyObject("[1,2]", "Variant")).toEqual([1, 2]);
    expect(cleanCodeInputEmptyObject("42", "Variant")).toBe(42);
  });
});

describe("cleanArrayCodeInput (Address List, Metafields, Line items)", () => {
  test.each([
    [
      "Address List",
      '[{"address1":"1 Main St","city":"Ottawa"}]',
      [{ address1: "1 Main St", city: "Ottawa" }],
    ],
    [
      "Metafields",
      '[{"namespace":"custom","key":"k","value":"v","type":"single_line_text_field"}]',
      [{ namespace: "custom", key: "k", value: "v", type: "single_line_text_field" }],
    ],
    [
      "Line items",
      '[{"variantId":"gid://shopify/ProductVariant/1","quantity":2}]',
      [{ variantId: "gid://shopify/ProductVariant/1", quantity: 2 }],
    ],
  ])("parses a JSON array for %s", (label, value, expected) => {
    expect(cleanArrayCodeInput(value, label)).toEqual(expected);
  });

  test("passes an array through unchanged", () => {
    expect(cleanArrayCodeInput([{ key: "k" }], "Metafields")).toEqual([{ key: "k" }]);
  });

  test("returns an empty array for an empty JSON array", () => {
    expect(cleanArrayCodeInput("[]", "Line items")).toEqual([]);
  });

  test.each([
    ["an empty string", ""],
    ["null", null],
  ])("returns undefined for %s", (_, value) => {
    expect(cleanArrayCodeInput(value, "Address List")).toBeUndefined();
  });

  test.each([
    ["a JSON object", '{"address1":"1 Main St"}'],
    ["an object", { address1: "1 Main St" }],
    ["the JSON literal null", "null"],
  ])("throws an invalid array error for %s", (_, value) => {
    expect(() => cleanArrayCodeInput(value, "Address List")).toThrow(
      "Invalid array for Address List input.",
    );
  });

  test("throws an invalid array error for text that is not JSON", () => {
    expect(() => cleanArrayCodeInput("not json", "Metafields")).toThrow(
      "Invalid array for Metafields input.",
    );
  });
});

describe("cleanCodeInput", () => {
  test("passes an object through unchanged", () => {
    expect(cleanCodeInput({ a: 1 })).toEqual({ a: 1 });
  });

  test("parses a JSON array string", () => {
    expect(cleanCodeInput("[1]")).toEqual([1]);
  });

  test.each([
    ["undefined", undefined],
    ["zero", 0],
  ])("returns an empty object for %s", (_, value) => {
    expect(cleanCodeInput(value)).toEqual({});
  });

  test("returns text that is not JSON as the raw string", () => {
    expect(cleanCodeInput("not json")).toBe("not json");
  });
});

describe("cleanKeyValueListInput", () => {
  test("returns an empty object for an empty list", () => {
    expect(cleanKeyValueListInput([])).toEqual({});
  });

  test("returns an empty object for undefined", () => {
    expect(cleanKeyValueListInput(undefined)).toEqual({});
  });

  test("keeps the last value of a repeated key", () => {
    expect(
      cleanKeyValueListInput([
        { key: "a", value: "1" },
        { key: "a", value: "2" },
      ]),
    ).toEqual({ a: "2" });
  });

  test("returns an empty object for a single pair that is not in a list", () => {
    expect(cleanKeyValueListInput({ key: "a", value: "1" })).toEqual({});
  });
});

describe("cleanValueListInput", () => {
  test("returns an empty list for an empty list, even when asked for undefined on no value", () => {
    expect(cleanValueListInput([])).toEqual([]);
    expect(cleanValueListInput([], true)).toEqual([]);
  });

  test("returns an empty list for a single string that is not in a list", () => {
    expect(cleanValueListInput("a")).toEqual([]);
  });

  test("converts each entry to a string, null to an empty string", () => {
    expect(cleanValueListInput([true, null])).toEqual(["true", ""]);
  });
});

describe("cleanOptionalValueListInput", () => {
  test("returns undefined for an empty list", () => {
    expect(cleanOptionalValueListInput([])).toBeUndefined();
  });

  test("returns undefined for a value that is not a list", () => {
    expect(cleanOptionalValueListInput("a")).toBeUndefined();
  });

  test("converts each entry to a string", () => {
    expect(cleanOptionalValueListInput(["a", 2])).toEqual(["a", "2"]);
  });
});

describe("toArray (Webhook Topic)", () => {
  test("passes an array through unchanged", () => {
    expect(toArray(["orders/create"])).toEqual(["orders/create"]);
  });

  test("wraps a single value in an array", () => {
    expect(toArray("orders/create")).toEqual(["orders/create"]);
  });

  test.each([
    ["undefined", undefined],
    ["null", null],
  ])("wraps %s in a one-element array", (_, value) => {
    expect(toArray(value)).toEqual([value]);
  });
});

describe("cleanPageLimit (Limit on the GraphQL list actions)", () => {
  test("a blank limit becomes the default page size, not zero records", () => {
    expect(cleanPageLimit("")).toBe(50);
    expect(cleanPageLimit(undefined)).toBe(50);
  });

  test("a typed limit is kept as a number", () => {
    expect(cleanPageLimit("20")).toBe(20);
    expect(cleanPageLimit(250)).toBe(250);
  });
});
