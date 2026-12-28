import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { listInventoryItemsGqlExamplePayload } from "../../../examplePayloads";
import { listInventoryItemsInputs } from "../../../inputsGql";
import { listInventoryItemsGql } from "./listInventoryItemsGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const { data: sample } = listInventoryItemsGqlExamplePayload;

const inventoryItemsReply = {
  data: { inventoryItems: { nodes: sample.inventoryItems, pageInfo: sample.pageInfo } },
};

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

describe("List Inventory Items", () => {
  test("sends the query, page size and cursor and returns the items with pageInfo", async () => {
    const { sent, scope } = captureVariables(inventoryItemsReply);

    const { result } = await invoke(listInventoryItemsGql, {
      shopifyConnection,
      getAlldata: false,
      query: "sku:EXAMPLE-SKU",
      pagination: { limit: 10, endCursor: "cursor-1" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 10, cursor: "cursor-1", query: "sku:EXAMPLE-SKU" });
    expect(result.data).toEqual(sample);
  });

  test("sends only the default page size when every optional input is left blank", async () => {
    const { sent, scope } = captureVariables(inventoryItemsReply);

    await invoke(listInventoryItemsGql, {
      shopifyConnection,
      getAlldata: listInventoryItemsInputs.getAlldata.clean(undefined),
      query: listInventoryItemsInputs.query.clean(""),
      pagination: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 50 });
  });

  test("fails when Shopify rejects the request", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(401, { errors: "[API] Invalid API key or access token" });

    await expect(
      invoke(listInventoryItemsGql, {
        shopifyConnection,
        getAlldata: false,
        query: undefined,
        pagination: undefined,
      }),
    ).rejects.toThrow("Invalid API key or access token");
    expect(scope.isDone()).toBe(true);
  });
});
