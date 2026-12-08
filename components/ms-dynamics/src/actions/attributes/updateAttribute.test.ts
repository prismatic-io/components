import { afterEach, describe, expect, test, vi } from "vitest";
import { createMockConnection, createMockContext } from "../../testHelpers";

const { mockUpdateAttribute } = vi.hoisted(() => ({ mockUpdateAttribute: vi.fn() }));

vi.mock("../../client", () => ({
  createCrmClient: vi.fn().mockResolvedValue({ updateAttribute: mockUpdateAttribute }),
}));

import { updateAttribute } from "./updateAttribute";

const conn = createMockConnection();
const ctx = createMockContext();
const ATTRIBUTE_ID = "6d7e8f90-1234-4567-b890-123456789abc";

describe("updateAttribute", () => {
  afterEach(() => vi.clearAllMocks());

  test("happy path returns the standard result record", async () => {
    mockUpdateAttribute.mockResolvedValueOnce(true);
    const attributeBody = { MetadataId: ATTRIBUTE_ID, SchemaName: "updated_field" };
    const result = await updateAttribute.perform(ctx, {
      connection: conn,
      entityId: "id-1",
      attributeBody,
    } as any);
    expect(result.data).toEqual({
      success: true,
      id: ATTRIBUTE_ID,
      message: "Attribute updated successfully",
    });
    expect(mockUpdateAttribute).toHaveBeenCalledWith({ entityKey: "id-1", data: attributeBody });
  });

  test("throws when Dataverse rejects the update with a failed precondition", async () => {
    mockUpdateAttribute.mockResolvedValueOnce(false);
    await expect(
      updateAttribute.perform(ctx, {
        connection: conn,
        entityId: "id-1",
        attributeBody: { MetadataId: ATTRIBUTE_ID },
      } as any)
    ).rejects.toThrow("412 Precondition Failed");
  });

  test("error path surfaces the failure", async () => {
    mockUpdateAttribute.mockRejectedValueOnce(new Error("Update failed"));
    await expect(
      updateAttribute.perform(ctx, {
        connection: conn,
        entityId: "id-1",
        attributeBody: {},
      } as any)
    ).rejects.toThrow("Update failed");
  });
});
