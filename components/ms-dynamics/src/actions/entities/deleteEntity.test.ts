import { afterEach, describe, expect, test, vi } from "vitest";
import { createMockConnection, createMockContext } from "../../testHelpers";

const { mockDeleteRecord } = vi.hoisted(() => ({ mockDeleteRecord: vi.fn() }));

vi.mock("../../client", () => ({
  createCrmClient: vi.fn().mockResolvedValue({ deleteRecord: mockDeleteRecord }),
}));

import { deleteEntity } from "./deleteEntity";

const conn = createMockConnection();
const ctx = createMockContext();
const ENTITY_ID = "f1a2b3c4-d5e6-4789-a012-3456789abcde";

describe("deleteEntity", () => {
  afterEach(() => vi.clearAllMocks());

  test("happy path returns the standard delete record", async () => {
    mockDeleteRecord.mockResolvedValueOnce(true);
    const result = await deleteEntity.perform(ctx, {
      entityType: "accounts",
      entityId: ENTITY_ID,
      connection: conn,
    } as any);
    expect(result.data).toEqual({
      success: true,
      id: ENTITY_ID,
      message: "Entity deleted successfully",
    });
    expect(mockDeleteRecord).toHaveBeenCalledWith({ key: ENTITY_ID, collection: "accounts" });
  });

  test("error path surfaces the failure", async () => {
    mockDeleteRecord.mockRejectedValueOnce(new Error("Entity not found"));
    await expect(
      deleteEntity.perform(ctx, {
        entityType: "accounts",
        entityId: "bad-id",
        connection: conn,
      } as any)
    ).rejects.toThrow("Entity not found");
  });
});
