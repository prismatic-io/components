import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { getFulfillmentOrderExamplePayload } from "../../examplePayloads";
import { getFulfillmentOrderInputs } from "../../inputs";
import { getFulfillmentOrder } from "./getFulfillmentOrder";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const FULFILLMENT_ORDER_GID = "gid://shopify/FulfillmentOrder/1046000778";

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

describe("Get Fulfillment Order", () => {
  test("Fulfillment Order ID turns a number into a GID and keeps a GID as it is", () => {
    const { clean } = getFulfillmentOrderInputs.fulfillmentOrderId;
    expect(clean("1046000778")).toBe(FULFILLMENT_ORDER_GID);
    expect(clean(FULFILLMENT_ORDER_GID)).toBe(FULFILLMENT_ORDER_GID);
  });

  test("sends the fulfillment order GID and returns the mapped fulfillment order", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getFulfillmentOrderExamplePayload.graphql);

    const { result } = await invoke(getFulfillmentOrder, {
      shopifyConnection,
      fulfillmentOrderId: FULFILLMENT_ORDER_GID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: FULFILLMENT_ORDER_GID });
    expect(result).toEqual(getFulfillmentOrderExamplePayload.restMap);
  });

  test("fails with a not found error when the fulfillment order does not exist", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { data: { fulfillmentOrder: null } });

    await expect(
      invoke(getFulfillmentOrder, { shopifyConnection, fulfillmentOrderId: FULFILLMENT_ORDER_GID }),
    ).rejects.toThrow("Fulfillment order gid://shopify/FulfillmentOrder/1046000778 not found.");
    expect(scope.isDone()).toBe(true);
  });
});
