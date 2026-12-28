import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { getFulfillmentServiceGqlExamplePayload } from "../../../examplePayloads";
import { getFulfillmentServiceGql } from "./getFulfillmentServiceGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const SERVICE_ID = "gid://shopify/FulfillmentService/1234567890?id=true";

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

describe("Get Fulfillment Service", () => {
  test("sends the service ID and returns the query data", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getFulfillmentServiceGqlExamplePayload);

    const { result } = await invoke(getFulfillmentServiceGql, {
      shopifyConnection,
      fulfillmentServiceId: SERVICE_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: SERVICE_ID });
    expect(result.data).toEqual(getFulfillmentServiceGqlExamplePayload.data);
  });

  test("fails when Shopify rejects the request", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(401, { errors: "[API] Invalid API key or access token" });

    await expect(
      invoke(getFulfillmentServiceGql, { shopifyConnection, fulfillmentServiceId: SERVICE_ID }),
    ).rejects.toThrow("Invalid API key or access token");
    expect(scope.isDone()).toBe(true);
  });
});
