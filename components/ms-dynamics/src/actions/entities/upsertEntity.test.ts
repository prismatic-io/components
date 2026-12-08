import { afterEach, describe, expect, test, vi } from "vitest";
import { upsertEntityExamplePayload } from "../../examplePayloads";
import { createMockConnection, createMockContext } from "../../testHelpers";

const { mockUpsert } = vi.hoisted(() => ({ mockUpsert: vi.fn() }));

vi.mock("../../client", () => ({
  createCrmClient: vi.fn().mockResolvedValue({ upsert: mockUpsert }),
}));

import { upsertEntityInputs } from "../../inputs";
import { upsertEntity } from "./upsertEntity";

const blankKeys = (args: Record<string, unknown>) =>
  Object.entries(args)
    .filter(([, value]) => value === "" || value === null)
    .map(([key]) => key);

const conn = createMockConnection();
const ctx = createMockContext();

describe("upsertEntity", () => {
  afterEach(() => vi.clearAllMocks());

  test("happy path returns upserted entity", async () => {
    mockUpsert.mockResolvedValueOnce(upsertEntityExamplePayload.data);
    const result = await upsertEntity.perform(ctx, {
      entityType: "accounts",
      entityId: "f1a2b3c4-d5e6-4789-a012-3456789abcde",
      fieldValues: { name: "Contoso Ltd." },
      dynamicValues: {},
      connection: conn,
    } as any);
    expect(result.data).toEqual(upsertEntityExamplePayload.data);
  });

  test("error path surfaces the failure", async () => {
    mockUpsert.mockRejectedValueOnce(new Error("Conflict"));
    await expect(
      upsertEntity.perform(ctx, {
        entityType: "accounts",
        entityId: "bad-id",
        fieldValues: {},
        dynamicValues: {},
        connection: conn,
      } as any)
    ).rejects.toThrow("Conflict");
  });

  test("omitted dynamicValues sends only the field values", async () => {
    mockUpsert.mockResolvedValueOnce(upsertEntityExamplePayload.data);
    await upsertEntity.perform(ctx, {
      entityType: "accounts",
      entityId: "id-1",
      fieldValues: { name: "Contoso" },
      dynamicValues: upsertEntityInputs.dynamicValues.clean(undefined),
      connection: conn,
    } as any);

    const [request] = mockUpsert.mock.calls[0];
    expect(request.data).toEqual({ name: "Contoso" });
    expect(blankKeys(request)).toEqual([]);
  });
});
