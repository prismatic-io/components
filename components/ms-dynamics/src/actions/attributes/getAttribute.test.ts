import { afterEach, describe, expect, test, vi } from "vitest";
import { getAttributeExamplePayload } from "../../examplePayloads";
import { createMockConnection, createMockContext } from "../../testHelpers";

const { mockRetrieveAttribute } = vi.hoisted(() => ({ mockRetrieveAttribute: vi.fn() }));

vi.mock("../../client", () => ({
  createCrmClient: vi.fn().mockResolvedValue({ retrieveAttribute: mockRetrieveAttribute }),
}));

import { getAttributeInputs } from "../../inputs";
import { getAttribute } from "./getAttribute";

const blankKeys = (args: Record<string, unknown>) =>
  Object.entries(args)
    .filter(([, value]) => value === "" || value === null)
    .map(([key]) => key);

const conn = createMockConnection();
const ctx = createMockContext();

describe("getAttribute", () => {
  afterEach(() => vi.clearAllMocks());

  test("happy path returns attribute data", async () => {
    mockRetrieveAttribute.mockResolvedValueOnce(getAttributeExamplePayload.data);
    const result = await getAttribute.perform(ctx, {
      connection: conn,
      entityId: "id-1",
      attributeType: "attr-key",
      fieldNames: ["LogicalName"],
      expandPropertyNames: undefined,
    } as any);
    expect(result.data).toEqual(getAttributeExamplePayload.data);
  });

  test("error path surfaces the failure", async () => {
    mockRetrieveAttribute.mockRejectedValueOnce(new Error("Attribute not found"));
    await expect(
      getAttribute.perform(ctx, {
        connection: conn,
        entityId: "id-1",
        attributeType: "bad-key",
        fieldNames: undefined,
        expandPropertyNames: undefined,
      } as any)
    ).rejects.toThrow("Attribute not found");
  });

  test("omitted expandPropertyNames sends no expand value", async () => {
    mockRetrieveAttribute.mockResolvedValueOnce(getAttributeExamplePayload.data);
    await getAttribute.perform(ctx, {
      connection: conn,
      entityId: "id-1",
      attributeType: "attr-key",
      fieldNames: ["LogicalName"],
      expandPropertyNames: getAttributeInputs.expandPropertyNames.clean(undefined),
    } as any);

    const [request] = mockRetrieveAttribute.mock.calls[0];
    expect(request.expand).toBeUndefined();
    expect(blankKeys(request)).toEqual([]);
  });
});
