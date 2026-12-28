import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { getFulfillmentGqlExamplePayload } from "../../../examplePayloads";
import { getFulfillmentGql } from "./getFulfillmentGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const FULFILLMENT_ID = "gid://shopify/Fulfillment/1234567890123";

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

describe("Get Fulfillment", () => {
  test("sends the fulfillment ID and returns the query data", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getFulfillmentGqlExamplePayload);

    const { result } = await invoke(getFulfillmentGql, {
      shopifyConnection,
      fulfillmentId: FULFILLMENT_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: FULFILLMENT_ID });
    expect(result.data).toEqual(getFulfillmentGqlExamplePayload.data);
  });

  test("fails when Shopify returns a GraphQL error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { errors: [{ message: "Invalid global id" }] });

    await expect(
      invoke(getFulfillmentGql, { shopifyConnection, fulfillmentId: "bad-id" }),
    ).rejects.toThrow("Invalid global id");
    expect(scope.isDone()).toBe(true);
  });
});
