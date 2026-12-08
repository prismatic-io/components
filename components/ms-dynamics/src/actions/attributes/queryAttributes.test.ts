import { afterEach, describe, expect, test, vi } from "vitest";
import { queryAttributesExamplePayload } from "../../examplePayloads";
import { createMockConnection, createMockContext } from "../../testHelpers";

const { mockRetrieveAttributes } = vi.hoisted(() => ({ mockRetrieveAttributes: vi.fn() }));

vi.mock("../../client", () => ({
  createCrmClient: vi.fn().mockResolvedValue({ retrieveAttributes: mockRetrieveAttributes }),
}));

import { queryAttributesInputs } from "../../inputs";
import { queryAttributes } from "./queryAttributes";

const blankKeys = (args: Record<string, unknown>) =>
  Object.entries(args)
    .filter(([, value]) => value === "" || value === null)
    .map(([key]) => key);

const conn = createMockConnection();
const ctx = createMockContext();

describe("queryAttributes", () => {
  afterEach(() => vi.clearAllMocks());

  test("happy path returns attributes", async () => {
    mockRetrieveAttributes.mockResolvedValueOnce(queryAttributesExamplePayload.data);
    const result = await queryAttributes.perform(ctx, {
      connection: conn,
      entityId: "id-1",
      attributeType: "String",
      fieldNames: ["LogicalName"],
      filterExpression: undefined,
      expandPropertyNames: undefined,
    } as any);
    expect(result.data).toEqual(queryAttributesExamplePayload.data);
  });

  test("error path surfaces the failure", async () => {
    mockRetrieveAttributes.mockRejectedValueOnce(new Error("SDK error"));
    await expect(
      queryAttributes.perform(ctx, {
        connection: conn,
        entityId: "id-1",
        attributeType: "String",
        fieldNames: undefined,
        filterExpression: undefined,
        expandPropertyNames: undefined,
      } as any)
    ).rejects.toThrow("SDK error");
  });

  test("omitted optionals: select, expand, castType and filter are undefined", async () => {
    mockRetrieveAttributes.mockResolvedValueOnce(queryAttributesExamplePayload.data);
    await queryAttributes.perform(ctx, {
      connection: conn,
      entityId: "id-1",
      attributeType: queryAttributesInputs.attributeType.clean(undefined),
      fieldNames: queryAttributesInputs.fieldNames.clean(undefined),
      filterExpression: queryAttributesInputs.filterExpression.clean(undefined),
      expandPropertyNames: queryAttributesInputs.expandPropertyNames.clean(undefined),
    } as any);

    const [request] = mockRetrieveAttributes.mock.calls[0];
    expect(request.select).toBeUndefined();
    expect(request.expand).toBeUndefined();
    expect(request.castType).toBeUndefined();
    expect(request.filter).toBeUndefined();
    expect(blankKeys(request)).toEqual([]);
  });
});
