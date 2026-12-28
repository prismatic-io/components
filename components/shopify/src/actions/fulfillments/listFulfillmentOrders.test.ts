import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { MAX_LIMIT } from "../../constants";
import { listFulfillmentOrdersExamplePayload } from "../../examplePayloads";
import { listFulfillmentOrders } from "./listFulfillmentOrders";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const { graphql: sample, restMap } = listFulfillmentOrdersExamplePayload;

const fulfillmentOrdersReply = {
  data: {
    order: {
      fulfillmentOrders: {
        nodes: sample.data.fulfillmentOrders,
        pageInfo: sample.data.pageInfo,
      },
    },
  },
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("List Fulfillment Orders", () => {
  test("turns the order ID into a GID, asks for every page and returns the mapped orders", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, fulfillmentOrdersReply);

    const { result } = await invoke(listFulfillmentOrders, {
      shopifyConnection,
      orderId: "1234567890123",
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      orderId: "gid://shopify/Order/1234567890123",
      first: MAX_LIMIT,
    });
    expect(result.data).toEqual({
      data: {
        fulfillment_orders: [
          {
            ...restMap.data.data.fulfillment_orders[0],
            request_status: "unsubmitted",
            status: "open",
          },
        ],
      },
      pagination: null,
      pageInfo: null,
      rel: null,
    });
  });

  test("fails when the order does not exist", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { data: { order: null } });

    await expect(
      invoke(listFulfillmentOrders, { shopifyConnection, orderId: "1234567890123" }),
    ).rejects.toThrow("Attribute order not found in data.");
    expect(scope.isDone()).toBe(true);
  });
});
