import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { getOrderGqlExamplePayload } from "../../../examplePayloads";
import { getOrderGql } from "./getOrderGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const ORDER_ID = "gid://shopify/Order/1234567890123";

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

describe("Get Order", () => {
  test("sends the order ID and returns the response data as is", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getOrderGqlExamplePayload);

    const { result } = await invoke(getOrderGql, { shopifyConnection, orderId: ORDER_ID });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: ORDER_ID });
    expect(result.data).toEqual(getOrderGqlExamplePayload.data);
  });

  test("returns a null order, without failing, when the order does not exist", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, { data: { order: null } });

    const { result } = await invoke(getOrderGql, { shopifyConnection, orderId: ORDER_ID });

    expect(result.data).toEqual({ order: null });
  });

  test("fails when Shopify answers with an HTTP error", async () => {
    nock(BASE).post(PATH).reply(500, { errors: "Internal Server Error" });

    await expect(invoke(getOrderGql, { shopifyConnection, orderId: ORDER_ID })).rejects.toThrow();
  });
});
