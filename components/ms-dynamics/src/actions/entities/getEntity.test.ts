import { afterEach, describe, expect, test, vi } from "vitest";
import { getEntityExamplePayload } from "../../examplePayloads";
import { createMockConnection, createMockContext } from "../../testHelpers";

const { mockRetrieve } = vi.hoisted(() => ({ mockRetrieve: vi.fn() }));

vi.mock("../../client", () => ({
  createCrmClient: vi.fn().mockResolvedValue({ retrieve: mockRetrieve }),
}));

import { getEntityInputs } from "../../inputs";
import { getEntity } from "./getEntity";

const blankKeys = (args: Record<string, unknown>) =>
  Object.entries(args)
    .filter(([, value]) => value === "" || value === null)
    .map(([key]) => key);

const conn = createMockConnection();
const ctx = createMockContext();

describe("getEntity", () => {
  afterEach(() => vi.clearAllMocks());

  test("happy path returns entity data", async () => {
    mockRetrieve.mockResolvedValueOnce(getEntityExamplePayload.data);
    const result = await getEntity.perform(ctx, {
      entityType: "accounts",
      entityId: "f1a2b3c4-d5e6-4789-a012-3456789abcde",
      fieldNames: ["name"],
      expandPropertyNames: undefined,
      connection: conn,
    } as any);
    expect(result.data).toEqual(getEntityExamplePayload.data);
  });

  test("error path surfaces the failure", async () => {
    mockRetrieve.mockRejectedValueOnce(new Error("Not Found"));
    await expect(
      getEntity.perform(ctx, {
        entityType: "accounts",
        entityId: "bad-id",
        fieldNames: undefined,
        expandPropertyNames: undefined,
        connection: conn,
      } as any)
    ).rejects.toThrow("Not Found");
  });

  test("omitted fieldNames and expandPropertyNames send no select or expand", async () => {
    mockRetrieve.mockResolvedValueOnce(getEntityExamplePayload.data);
    await getEntity.perform(ctx, {
      entityType: "accounts",
      entityId: "id-1",
      fieldNames: getEntityInputs.fieldNames.clean(undefined),
      expandPropertyNames: getEntityInputs.expandPropertyNames.clean(undefined),
      connection: conn,
    } as any);

    const [request] = mockRetrieve.mock.calls[0];
    expect(request.select).toBeUndefined();
    expect(request).not.toHaveProperty("expand");
    expect(blankKeys(request)).toEqual([]);
  });
});
