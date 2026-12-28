import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { getInventoryItemsGqlExamplePayload } from "../../../examplePayloads";
import { getInventoryItemsGql } from "./getInventoryItemsGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const ITEM_ID = "gid://shopify/InventoryItem/12345678901234";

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

describe("Get Inventory Item", () => {
  test("sends the item ID and returns the query data", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getInventoryItemsGqlExamplePayload);

    const { result } = await invoke(getInventoryItemsGql, { shopifyConnection, itemId: ITEM_ID });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: ITEM_ID });
    expect(result.data).toEqual(getInventoryItemsGqlExamplePayload.data);
  });

  test("fails when Shopify returns a GraphQL error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { errors: [{ message: "Invalid global id" }] });

    await expect(
      invoke(getInventoryItemsGql, { shopifyConnection, itemId: "bad-id" }),
    ).rejects.toThrow("Invalid global id");
    expect(scope.isDone()).toBe(true);
  });
});
