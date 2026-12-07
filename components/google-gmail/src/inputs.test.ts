import { describe, expect, it } from "vitest";
import { labelIdsInput } from "./inputs";

const clean = labelIdsInput.clean as (value: unknown) => unknown;

describe("labelIdsInput clean", () => {
  it("returns the label IDs as strings", () => {
    expect(clean(["INBOX", "IMPORTANT"])).toEqual(["INBOX", "IMPORTANT"]);
  });

  it.each([[[]], [undefined], [null], [""]])("returns an empty list for %j", (value) => {
    expect(clean(value)).toEqual([]);
  });

  it("wraps a single label ID string in a list", () => {
    expect(clean("INBOX")).toEqual(["INBOX"]);
  });

  it("parses a JSON array string", () => {
    expect(clean('["INBOX", "Label_1"]')).toEqual(["INBOX", "Label_1"]);
  });

  it("rejects a malformed JSON array string", () => {
    expect(() => clean("[INBOX")).toThrow("Label IDs is not a valid JSON array");
  });

  it.each([[{ id: "INBOX" }], [42]])("rejects %j", (value) => {
    expect(() => clean(value)).toThrow();
  });
});
