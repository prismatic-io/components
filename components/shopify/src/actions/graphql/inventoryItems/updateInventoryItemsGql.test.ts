import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { updateInventoryItemsGqlExamplePayload } from "../../../examplePayloads";
import { updateInventoryItemsInputs } from "../../../inputsGql";
import { updateInventoryItemsGql } from "./updateInventoryItemsGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const ITEM_ID = "gid://shopify/InventoryItem/12345678901234";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const captureVariables = (reply: object) => {
  const sent: { variables?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: Record<string, unknown> }) => {
      sent.variables = body.variables;
      return true;
    })
    .reply(200, reply);
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Update Inventory Item", () => {
  test("sends the item ID with every field and returns the mutation data", async () => {
    const { sent, scope } = captureVariables(updateInventoryItemsGqlExamplePayload);

    const { result } = await invoke(updateInventoryItemsGql, {
      shopifyConnection,
      itemId: ITEM_ID,
      sku: "EXAMPLE-SKU",
      cost: "10.0",
      tracked: true,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      id: ITEM_ID,
      input: { cost: "10.0", tracked: true, sku: "EXAMPLE-SKU" },
    });
    expect(result.data).toEqual(updateInventoryItemsGqlExamplePayload.data);
  });

  test("sends an empty input when every optional field is left blank", async () => {
    const { sent, scope } = captureVariables(updateInventoryItemsGqlExamplePayload);

    await invoke(updateInventoryItemsGql, {
      shopifyConnection,
      itemId: ITEM_ID,
      sku: updateInventoryItemsInputs.sku.clean(""),
      cost: updateInventoryItemsInputs.cost.clean(""),
      tracked: updateInventoryItemsInputs.tracked.clean(undefined),
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: ITEM_ID, input: {} });
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          inventoryItemUpdate: {
            inventoryItem: null,
            userErrors: [{ field: ["input", "cost"], message: "Cost must be a valid number" }],
          },
        },
      });

    await expect(
      invoke(updateInventoryItemsGql, {
        shopifyConnection,
        itemId: ITEM_ID,
        sku: undefined,
        cost: "not-a-number",
        tracked: undefined,
      }),
    ).rejects.toThrow("Cost must be a valid number");
    expect(scope.isDone()).toBe(true);
  });
});
