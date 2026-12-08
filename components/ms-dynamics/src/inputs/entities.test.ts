import { describe, expect, test } from "vitest";
import { includeAllCustomRecordTypes } from "./common";
import { batchEntityActionsInputs, createEntityInputs } from "./entities";

const parseBatchedActions = batchEntityActionsInputs.actions.clean;

describe("parseBatchedActions", () => {
  test("valid batch array parses correctly", () => {
    const input = [
      { collection: "accounts", action: "create", data: { name: "test" } },
      { collection: "accounts", action: "update", key: "abc-123", data: { name: "updated" } },
      { collection: "accounts", action: "delete", key: "abc-456" },
    ];
    const result = parseBatchedActions(input);
    expect(Array.isArray(result)).toBe(true);
    expect(result).toHaveLength(3);
  });

  test("non-array throws", () => {
    expect(() => parseBatchedActions("not-an-array")).toThrow(
      "Batch Actions must be specified as a JSON or JavaScript array"
    );
  });

  test("missing collection throws", () => {
    const input = [{ action: "create", data: { name: "test" } }];
    expect(() => parseBatchedActions(input)).toThrow("missing a collection");
  });

  test("invalid action type throws", () => {
    const input = [{ collection: "accounts", action: "invalid", data: {} }];
    expect(() => parseBatchedActions(input)).toThrow(
      "missing an action type, or the action type doesn't match"
    );
  });

  test("update without key throws", () => {
    const input = [{ collection: "accounts", action: "update", data: { name: "test" } }];
    expect(() => parseBatchedActions(input)).toThrow("missing an entity key");
  });

  test("create without data throws", () => {
    const input = [{ collection: "accounts", action: "create" }];
    expect(() => parseBatchedActions(input)).toThrow("missing data");
  });

  test("a string reference is kept on the action", () => {
    const input = [{ collection: "accounts", action: "delete", key: "abc-1", reference: "row-7" }];
    expect(parseBatchedActions(input)).toEqual(input);
  });

  test("a reference that is not a string throws", () => {
    const input = [{ collection: "accounts", action: "delete", key: "abc-1", reference: 7 }];
    expect(() => parseBatchedActions(input)).toThrow("reference that is not a string");
  });
});

describe("continueOnError.clean", () => {
  const clean = batchEntityActionsInputs.continueOnError.clean;

  test("true values return true", () => {
    expect(clean(true)).toBe(true);
    expect(clean("true")).toBe(true);
  });

  test("false, the default and an omitted value return false", () => {
    expect(clean(false)).toBe(false);
    expect(clean("false")).toBe(false);
    expect(clean(undefined)).toBe(false);
  });
});

describe("includeAllCustomRecordTypes.clean", () => {
  test("truthy value returns true", () => {
    expect(includeAllCustomRecordTypes.clean(true)).toBe(true);
    expect(includeAllCustomRecordTypes.clean("true")).toBe(true);
  });

  test("falsy/undefined defaults to true (toBool(value, true))", () => {
    expect(includeAllCustomRecordTypes.clean(undefined)).toBe(true);
    expect(includeAllCustomRecordTypes.clean(null)).toBe(true);
  });
});

const cleanFieldValues = createEntityInputs.fieldValues.clean;

describe("fieldValues clean", () => {
  test("converts a key/value list to an object", () => {
    expect(
      cleanFieldValues([
        { key: "name", value: "Contoso" },
        { key: "telephone1", value: "+1-555-010-1010" },
      ])
    ).toEqual({ name: "Contoso", telephone1: "+1-555-010-1010" });
  });

  test("returns an empty object when omitted", () => {
    expect(cleanFieldValues(undefined)).toEqual({});
  });
});
