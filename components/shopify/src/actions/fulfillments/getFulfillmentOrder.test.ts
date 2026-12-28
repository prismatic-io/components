import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { getFulfillmentOrder } from "./getFulfillmentOrder";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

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
  test("fails with a not found error when the fulfillment order does not exist", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { data: { fulfillmentOrder: null } });

    await expect(
      invoke(getFulfillmentOrder, { shopifyConnection, fulfillmentOrderId: "1046000778" }),
    ).rejects.toThrow("Fulfillment order gid://shopify/FulfillmentOrder/1046000778 not found.");
    expect(scope.isDone()).toBe(true);
  });
});
