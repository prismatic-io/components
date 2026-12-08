import { afterEach, describe, expect, test, vi } from "vitest";
import { createEntityExamplePayload } from "../../examplePayloads";
import { createMockConnection, createMockContext } from "../../testHelpers";

const { mockCreate } = vi.hoisted(() => ({ mockCreate: vi.fn() }));

vi.mock("../../client", () => ({
  createCrmClient: vi.fn().mockResolvedValue({ create: mockCreate }),
}));

import { createEntityInputs } from "../../inputs";
import { createEntity } from "./createEntity";

const blankKeys = (args: Record<string, unknown>) =>
  Object.entries(args)
    .filter(([, value]) => value === "" || value === null)
    .map(([key]) => key);

const conn = createMockConnection();
const ctx = createMockContext();

describe("createEntity", () => {
  afterEach(() => vi.clearAllMocks());

  test("happy path returns created entity", async () => {
    mockCreate.mockResolvedValueOnce(createEntityExamplePayload.data);
    const result = await createEntity.perform(ctx, {
      entityType: "accounts",
      fieldValues: { name: "Contoso Ltd." },
      dynamicValues: {},
      connection: conn,
    } as any);
    expect(result.data).toEqual(createEntityExamplePayload.data);
  });

  test("error path surfaces the failure", async () => {
    mockCreate.mockRejectedValueOnce(new Error("Duplicate record"));
    await expect(
      createEntity.perform(ctx, {
        entityType: "accounts",
        fieldValues: { name: "Contoso Ltd." },
        dynamicValues: {},
        connection: conn,
      } as any)
    ).rejects.toThrow("Duplicate record");
  });

  test("omitted dynamicValues sends only the field values", async () => {
    mockCreate.mockResolvedValueOnce(createEntityExamplePayload.data);
    await createEntity.perform(ctx, {
      entityType: "accounts",
      fieldValues: { name: "Contoso" },
      dynamicValues: createEntityInputs.dynamicValues.clean(undefined),
      connection: conn,
    } as any);

    const [request] = mockCreate.mock.calls[0];
    expect(request.data).toEqual({ name: "Contoso" });
    expect(blankKeys(request)).toEqual([]);
  });
});
