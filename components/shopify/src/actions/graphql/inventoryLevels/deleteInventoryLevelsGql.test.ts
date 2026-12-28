import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { deleteInventoryLevelsGqlExamplePayload } from "../../../examplePayloads";
import { deleteInventoryLevelsGql } from "./deleteInventoryLevelsGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const LEVEL_ID = "gid://shopify/InventoryLevel/820859520?inventory_item_id=826867926";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Delete Inventory Levels", () => {
  test("sends the inventory level ID and returns the inventoryDeactivate payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { inventoryDeactivate: deleteInventoryLevelsGqlExamplePayload.data } });

    const { result } = await invoke(deleteInventoryLevelsGql, {
      shopifyConnection,
      levelId: LEVEL_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ inventoryLevelId: LEVEL_ID });
    expect(result.data).toEqual(deleteInventoryLevelsGqlExamplePayload.data);
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          inventoryDeactivate: {
            userErrors: [{ field: ["inventoryLevelId"], message: "Inventory level not found" }],
          },
        },
      });

    await expect(
      invoke(deleteInventoryLevelsGql, { shopifyConnection, levelId: LEVEL_ID }),
    ).rejects.toThrow("Inventory level not found");
    expect(scope.isDone()).toBe(true);
  });
});
