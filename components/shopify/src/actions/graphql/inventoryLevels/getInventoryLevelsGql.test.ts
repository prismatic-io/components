import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { getInventoryLevelsGqlExamplePayload } from "../../../examplePayloads";
import { getInventoryLevelsGql } from "./getInventoryLevelsGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const LEVEL_ID = "gid://shopify/InventoryLevel/523463154?inventory_item_id=43729076";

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

describe("Get Inventory Levels", () => {
  test("sends the inventory level ID and returns the query data", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getInventoryLevelsGqlExamplePayload);

    const { result } = await invoke(getInventoryLevelsGql, {
      shopifyConnection,
      levelId: LEVEL_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: LEVEL_ID });
    expect(result.data).toEqual(getInventoryLevelsGqlExamplePayload.data);
  });

  test("fails when Shopify returns a GraphQL error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { errors: [{ message: "Invalid global id" }] });

    await expect(
      invoke(getInventoryLevelsGql, { shopifyConnection, levelId: "bad-id" }),
    ).rejects.toThrow("Invalid global id");
    expect(scope.isDone()).toBe(true);
  });
});
