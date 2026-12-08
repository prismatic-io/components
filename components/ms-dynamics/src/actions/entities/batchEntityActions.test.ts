import { afterEach, describe, expect, test, vi } from "vitest";
import { batchEntityActionsExamplePayload } from "../../examplePayloads";
import { createMockConnection, createMockContext } from "../../testHelpers";

const { mockStartBatch, mockCreate, mockUpdate, mockDeleteRecord, mockExecuteBatch } = vi.hoisted(
  () => ({
    mockStartBatch: vi.fn(),
    mockCreate: vi.fn(),
    mockUpdate: vi.fn(),
    mockDeleteRecord: vi.fn(),
    mockExecuteBatch: vi.fn(),
  })
);

vi.mock("../../client", () => ({
  createCrmClient: vi.fn().mockResolvedValue({
    startBatch: mockStartBatch,
    create: mockCreate,
    update: mockUpdate,
    deleteRecord: mockDeleteRecord,
    executeBatch: mockExecuteBatch,
  }),
}));

import { batchEntityActions } from "./batchEntityActions";

const conn = createMockConnection();
const ctx = createMockContext();

describe("batchEntityActions", () => {
  afterEach(() => vi.clearAllMocks());

  test("happy path executes batch and returns results", async () => {
    mockExecuteBatch.mockResolvedValueOnce(batchEntityActionsExamplePayload.data);

    const actions = [
      {
        collection: "accounts",
        action: "create" as const,
        data: { name: "test" },
        returnRepresentation: true,
      },
      {
        collection: "accounts",
        action: "update" as const,
        key: "abc",
        data: { name: "updated" },
        returnRepresentation: false,
      },
      { collection: "accounts", action: "delete" as const, key: "def" },
    ];

    const result = await batchEntityActions.perform(ctx, {
      connection: conn,
      actions,
    } as any);

    expect(mockStartBatch).toHaveBeenCalledOnce();
    expect(mockCreate).toHaveBeenCalledOnce();
    expect(mockUpdate).toHaveBeenCalledOnce();
    expect(mockDeleteRecord).toHaveBeenCalledOnce();
    expect(mockExecuteBatch).toHaveBeenCalledOnce();
    expect(mockExecuteBatch).toHaveBeenCalledWith();
    expect(result.data).toEqual(batchEntityActionsExamplePayload.data);
  });

  test("Continue On Error runs the operations independently and returns one result each", async () => {
    const failure = Object.assign(new Error(), {
      status: 400,
      error: { code: "0x80040203", message: "The name cannot be empty." },
    });
    mockExecuteBatch.mockResolvedValueOnce(["11111111-2222-4333-8444-555555555555", failure, true]);

    const result = await batchEntityActions.perform(ctx, {
      connection: conn,
      continueOnError: true,
      actions: [
        { collection: "accounts", action: "create", data: { name: "A" }, reference: "row-1" },
        { collection: "accounts", action: "update", key: "abc", data: { name: "" } },
        { collection: "accounts", action: "delete", key: "def", reference: "row-3" },
      ],
    } as any);

    expect(mockExecuteBatch).toHaveBeenCalledWith({ inChangeSet: false, continueOnError: true });
    expect(result.data).toEqual([
      {
        index: 0,
        reference: "row-1",
        action: "create",
        collection: "accounts",
        success: true,
        id: "11111111-2222-4333-8444-555555555555",
        record: null,
        error: null,
      },
      {
        index: 1,
        reference: null,
        action: "update",
        collection: "accounts",
        success: false,
        id: "abc",
        record: null,
        error: { status: 400, code: "0x80040203", message: "The name cannot be empty." },
      },
      {
        index: 2,
        reference: "row-3",
        action: "delete",
        collection: "accounts",
        success: true,
        id: "def",
        record: null,
        error: null,
      },
    ]);
  });

  test("a batch rejected with an array of errors surfaces the first error", async () => {
    const failure = Object.assign(new Error(), {
      status: 400,
      error: { code: "0x80040203", message: "The name cannot be empty." },
    });
    mockExecuteBatch.mockRejectedValueOnce([failure]);
    await expect(
      batchEntityActions.perform(ctx, {
        connection: conn,
        actions: [{ collection: "accounts", action: "create" as const, data: { name: "" } }],
      } as any)
    ).rejects.toThrow("The name cannot be empty. (status 400, code 0x80040203)");
  });

  test("examplePerform returns the example payload by default", async () => {
    const result = await batchEntityActions.examplePerform?.(ctx, {
      connection: conn,
      continueOnError: false,
      actions: [],
    } as any);
    expect(result).toEqual(batchEntityActionsExamplePayload);
    expect(mockExecuteBatch).not.toHaveBeenCalled();
  });

  test("examplePerform returns one result per action when Continue On Error is true", async () => {
    const result = await batchEntityActions.examplePerform?.(ctx, {
      connection: conn,
      continueOnError: true,
      actions: [
        { collection: "accounts", action: "create", data: { name: "A" }, reference: "row-1" },
        { collection: "accounts", action: "delete", key: "def" },
      ],
    } as any);
    expect(result?.data).toEqual([
      {
        index: 0,
        reference: "row-1",
        action: "create",
        collection: "accounts",
        success: true,
        id: "11111111-2222-4333-8444-555555555555",
        record: null,
        error: null,
      },
      {
        index: 1,
        reference: null,
        action: "delete",
        collection: "accounts",
        success: true,
        id: "def",
        record: null,
        error: null,
      },
    ]);
    expect(mockExecuteBatch).not.toHaveBeenCalled();
  });

  test("error path surfaces the failure", async () => {
    mockExecuteBatch.mockRejectedValueOnce(new Error("Batch failed"));
    await expect(
      batchEntityActions.perform(ctx, {
        connection: conn,
        actions: [{ collection: "accounts", action: "create" as const, data: { name: "test" } }],
      } as any)
    ).rejects.toThrow("Batch failed");
  });
});
