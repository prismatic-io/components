import { describe, expect, test } from "vitest";
import type { BatchedActions } from "../types";
import { toBatchFailure, toBatchOperationResults } from "./batch";

const makeFailure = (status: number, code: string, message: string) =>
  Object.assign(new Error(), { status, error: { code, message } });

const CREATED_ID = "11111111-2222-4333-8444-555555555555";

const actions: BatchedActions = [
  { collection: "accounts", action: "create", data: { name: "A" }, reference: "row-1" },
  { collection: "accounts", action: "update", key: "key-2", data: { name: "" } },
  { collection: "accounts", action: "delete", key: "key-3", reference: "row-3" },
  {
    collection: "contacts",
    action: "create",
    data: { lastname: "D" },
    returnRepresentation: true,
  },
];

describe("toBatchOperationResults", () => {
  test("pairs each operation with its result by position", () => {
    const record = { contactid: "44444444-5555-4666-8777-888888888888", lastname: "D" };
    const results = toBatchOperationResults(actions, [
      CREATED_ID,
      makeFailure(400, "0x80040203", "The name cannot be empty."),
      true,
      record,
    ]);

    expect(results).toEqual([
      {
        index: 0,
        reference: "row-1",
        action: "create",
        collection: "accounts",
        success: true,
        id: CREATED_ID,
        record: null,
        error: null,
      },
      {
        index: 1,
        reference: null,
        action: "update",
        collection: "accounts",
        success: false,
        id: "key-2",
        record: null,
        error: { status: 400, code: "0x80040203", message: "The name cannot be empty." },
      },
      {
        index: 2,
        reference: "row-3",
        action: "delete",
        collection: "accounts",
        success: true,
        id: "key-3",
        record: null,
        error: null,
      },
      {
        index: 3,
        reference: null,
        action: "create",
        collection: "contacts",
        success: true,
        id: null,
        record,
        error: null,
      },
    ]);
  });

  test("reads the message from the Error itself when the body carried none", () => {
    const [result] = toBatchOperationResults(
      [{ collection: "accounts", action: "delete", key: "key-1" }],
      [new Error("socket hang up")]
    );
    expect(result.error).toEqual({ status: null, code: null, message: "socket hang up" });
  });

  test("reports a create that returns neither a record ID nor a record as a failure", () => {
    const [result] = toBatchOperationResults(
      [{ collection: "accounts", action: "create", data: { name: "A" } }],
      [undefined]
    );
    expect(result).toMatchObject({
      success: false,
      id: null,
      record: null,
      error: {
        status: null,
        code: null,
        message: "Dynamics returned no record ID or record for this create.",
      },
    });
  });

  test("throws when the result count differs from the operation count", () => {
    expect(() => toBatchOperationResults(actions, [CREATED_ID])).toThrow(
      "Dynamics returned 1 results for 4 batch operations"
    );
  });
});

describe("toBatchFailure", () => {
  test("returns a value that is not an array unchanged", () => {
    const error = new Error("Batch failed");
    expect(toBatchFailure(error)).toBe(error);
  });

  test("turns a rejected array into the first operation error", () => {
    const failure = toBatchFailure([makeFailure(400, "0x80040203", "The name cannot be empty.")]);
    expect(failure).toBeInstanceOf(Error);
    expect((failure as Error).message).toBe(
      "The name cannot be empty. (status 400, code 0x80040203)"
    );
  });

  test("reports a rejected array that holds no error", () => {
    const failure = toBatchFailure([]);
    expect((failure as Error).message).toBe(
      "The batch request failed and Dynamics returned no error details."
    );
  });
});
