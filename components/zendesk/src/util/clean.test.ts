import { describe, expect, it } from "vitest";
import { cleanValueList } from "./clean";

describe("cleanValueList", () => {
  it("returns the values as strings when the list has entries", () => {
    expect(cleanValueList(["ticket.created", 2])).toEqual([
      "ticket.created",
      "2",
    ]);
  });

  it("returns undefined for an empty list", () => {
    expect(cleanValueList([])).toBeUndefined();
  });

  it("returns undefined for undefined", () => {
    expect(cleanValueList(undefined)).toBeUndefined();
  });
});
