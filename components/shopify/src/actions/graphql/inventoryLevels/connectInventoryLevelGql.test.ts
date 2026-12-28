import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { connectInventoryLevelGqlExamplePayload } from "../../../examplePayloads";
import { connectInventoryLevelGql } from "./connectInventoryLevelGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const LOCATION_ID = "gid://shopify/Location/346779380";
const ITEM_ID = "gid://shopify/InventoryItem/43729076";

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

describe("Connect Inventory Item to Location", () => {
  test("sends the location and item IDs and returns the inventoryActivate payload", async () => {
    const sent: { query?: string; variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { query?: string; variables?: Record<string, unknown> }) => {
        sent.query = body.query;
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { inventoryActivate: connectInventoryLevelGqlExamplePayload.data } });

    const { result } = await invoke(connectInventoryLevelGql, {
      shopifyConnection,
      locationId: LOCATION_ID,
      itemId: ITEM_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toContain("@idempotent(key: $idempotencyKey)");
    expect(sent.variables).toEqual({
      locationId: LOCATION_ID,
      inventoryItemId: ITEM_ID,
      idempotencyKey: expect.stringMatching(/^[0-9a-f-]{36}$/),
    });
    expect(result.data).toEqual(connectInventoryLevelGqlExamplePayload.data);
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          inventoryActivate: {
            inventoryLevel: null,
            userErrors: [{ field: ["locationId"], message: "Location could not be found" }],
          },
        },
      });

    await expect(
      invoke(connectInventoryLevelGql, {
        shopifyConnection,
        locationId: LOCATION_ID,
        itemId: ITEM_ID,
      }),
    ).rejects.toThrow("Location could not be found");
    expect(scope.isDone()).toBe(true);
  });
});
