import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { countProductsGqlExamplePayload } from "../../examplePayloads";
import { countProducts } from "./countProducts";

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

describe("Count Products", () => {
  test("sends the CountProducts query without variables and returns the count", async () => {
    const sent: { query?: string; variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { query?: string; variables?: Record<string, unknown> }) => {
        sent.query = body.query;
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { productsCount: countProductsGqlExamplePayload.data.data } });

    const { result } = await invoke(countProducts, { shopifyConnection });

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toContain("productsCount");
    expect(sent.variables).toBeUndefined();
    expect(result.data).toEqual(countProductsGqlExamplePayload.data);
  });

  test("fails on an HTTP error", async () => {
    nock(BASE).post(PATH).reply(401, { errors: "Invalid API key or access token" });

    await expect(invoke(countProducts, { shopifyConnection })).rejects.toThrow();
  });
});
