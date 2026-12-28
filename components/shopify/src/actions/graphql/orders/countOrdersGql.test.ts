import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { countOrdersGqlExamplePayload } from "../../../examplePayloads";
import { countOrdersGql } from "./countOrdersGql";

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

describe("Count Orders", () => {
  test("sends no variables and returns the ordersCount", async () => {
    const sent: { body?: { query?: string; variables?: unknown } } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { query?: string; variables?: unknown }) => {
        sent.body = body;
        return true;
      })
      .reply(200, { data: { ordersCount: countOrdersGqlExamplePayload.data } });

    const { result } = await invoke(countOrdersGql, { shopifyConnection });

    expect(scope.isDone()).toBe(true);
    expect(sent.body?.query).toContain("ordersCount");
    expect(sent.body?.variables).toBeUndefined();
    expect(result.data).toEqual(countOrdersGqlExamplePayload.data);
  });

  test("fails when Shopify answers with an HTTP error", async () => {
    nock(BASE).post(PATH).reply(401, { errors: "[API] Invalid API key or access token" });

    await expect(invoke(countOrdersGql, { shopifyConnection })).rejects.toThrow();
  });
});
