import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { listFulfillmentServicesGqlExamplePayload } from "../../../examplePayloads";
import { listFulfillmentServicesGql } from "./listFulfillmentServicesGql";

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

describe("List Fulfillment Services", () => {
  test("sends no variables and returns the shop's fulfillment services", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { shop: listFulfillmentServicesGqlExamplePayload.data } });

    const { result } = await invoke(listFulfillmentServicesGql, { shopifyConnection });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toBeUndefined();
    expect(result.data).toEqual(listFulfillmentServicesGqlExamplePayload.data);
  });

  test("fails when Shopify rejects the request", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(401, { errors: "[API] Invalid API key or access token" });

    await expect(invoke(listFulfillmentServicesGql, { shopifyConnection })).rejects.toThrow(
      "Invalid API key or access token",
    );
    expect(scope.isDone()).toBe(true);
  });
});
