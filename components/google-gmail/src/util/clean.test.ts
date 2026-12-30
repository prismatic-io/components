import { describe, expect, it } from "vitest";
import { userIdInput } from "../inputs/common";
import {
  cleanAttachmentsData,
  cleanEmailList,
  cleanNumberInput,
  cleanOptionalString,
  cleanStringInput,
  cleanStringList,
} from "./clean";

describe("cleanNumberInput", () => {
  it("coerces a numeric string or number", () => {
    expect(cleanNumberInput("10")).toBe(10);
    expect(cleanNumberInput(25)).toBe(25);
  });

  it.each([[""], [undefined], [null]])("returns undefined for %j", (value) => {
    expect(cleanNumberInput(value)).toBeUndefined();
  });

  it("returns undefined for 0, which it treats as not set", () => {
    expect(cleanNumberInput(0)).toBeUndefined();
  });

  it("throws for a non-numeric value", () => {
    expect(() => cleanNumberInput("abc")).toThrow("cannot be coerced to a number");
  });
});

describe("cleanStringInput", () => {
  it("returns the value as a string, untrimmed", () => {
    expect(cleanStringInput(" INBOX ")).toBe(" INBOX ");
    expect(cleanStringInput(5)).toBe("5");
  });

  it.each([[""], [undefined], [null]])("returns undefined for %j", (value) => {
    expect(cleanStringInput(value)).toBeUndefined();
  });
});

describe("cleanOptionalString", () => {
  it("returns the value as a string", () => {
    expect(cleanOptionalString("from:ada@example.com")).toBe("from:ada@example.com");
  });

  it.each([[""], [undefined], [null]])("returns undefined for %j", (value) => {
    expect(cleanOptionalString(value)).toBeUndefined();
  });
});

describe("cleanStringList", () => {
  it("returns every value as a string", () => {
    expect(cleanStringList(["INBOX", 42])).toEqual(["INBOX", "42"]);
  });

  it.each([[[]], [undefined], [null]])("returns an empty list for %j", (value) => {
    expect(cleanStringList(value)).toEqual([]);
  });

  it("wraps a single string in a list", () => {
    expect(cleanStringList("INBOX")).toEqual(["INBOX"]);
  });

  it("returns an empty list for an empty string", () => {
    expect(cleanStringList("")).toEqual([]);
  });
});

describe("cleanEmailList", () => {
  it("joins the addresses with a comma and a space", () => {
    expect(cleanEmailList(["ada@example.com", "Grace <grace@example.com>"])).toBe(
      "ada@example.com, Grace <grace@example.com>",
    );
  });

  it.each([[[]], [undefined], [null]])("returns an empty string for %j", (value) => {
    expect(cleanEmailList(value)).toBe("");
  });

  it("passes a single address string through", () => {
    expect(cleanEmailList("ada@example.com")).toBe("ada@example.com");
  });

  it("passes a comma-separated string through as written", () => {
    expect(cleanEmailList("ada@example.com, grace@example.com")).toBe(
      "ada@example.com, grace@example.com",
    );
  });

  it("returns an empty string for an empty string", () => {
    expect(cleanEmailList("")).toBe("");
  });
});

describe("cleanAttachmentsData", () => {
  const expected = [{ filename: "notes.txt", content: Buffer.from("plain notes") }];

  it("maps key/value pairs to file names and buffers", () => {
    expect(cleanAttachmentsData([{ key: "notes.txt", value: "plain notes" }])).toEqual(expected);
  });

  it("parses the JSON string form", () => {
    expect(cleanAttachmentsData('[{"key":"notes.txt","value":"plain notes"}]')).toEqual(expected);
  });

  it.each([[[]], [undefined], [""], ["[]"]])("returns an empty list for %j", (value) => {
    expect(cleanAttachmentsData(value)).toEqual([]);
  });

  it("throws for a string that is not JSON", () => {
    expect(() => cleanAttachmentsData("not json")).toThrow(
      "Attachments data is not a valid JSON string",
    );
  });

  it("throws for a value that is not a list", () => {
    expect(() => cleanAttachmentsData('{"key":"notes.txt"}')).toThrow(
      "Attachments must be an array",
    );
  });

  it("throws for an entry that is not an object", () => {
    expect(() => cleanAttachmentsData([null])).toThrow("Attachment at index 0 is not an object");
  });

  it("throws for an entry without a key", () => {
    expect(() => cleanAttachmentsData([{ value: "plain notes" }])).toThrow(
      "Attachment at index 0 does not have a valid 'key' property",
    );
  });

  it("throws for an entry without a value", () => {
    expect(() => cleanAttachmentsData([{ key: "notes.txt" }])).toThrow(
      "Attachment at index 0 does not have a 'value' property",
    );
  });

  it("throws for a value that cannot become a buffer", () => {
    expect(() => cleanAttachmentsData([{ key: "notes.txt", value: 5 }])).toThrow(
      "Attachment at index 0 does not have a valid 'value' property that can be parsed to Buffer",
    );
  });
});

describe("userIdInput clean", () => {
  const clean = userIdInput.clean as (value: unknown) => unknown;

  it("returns the user ID", () => {
    expect(clean("ada@example.com")).toBe("ada@example.com");
  });

  it.each([[undefined], [null], [""]])("defaults to me for %j", (value) => {
    expect(clean(value)).toBe("me");
  });
});
