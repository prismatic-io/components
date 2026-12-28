import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { getShopConfigExamplePayload } from "../../examplePayloads";
import { getShopConfig } from "./getShopConfig";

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

describe("Get Shop Configuration", () => {
  test("sends the GetShopConfig query and returns the shop mapped to REST field names", async () => {
    const sent: { query?: string; variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { query?: string; variables?: Record<string, unknown> }) => {
        sent.query = body.query;
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getShopConfigExamplePayload.graphql);

    const { result } = await invoke(getShopConfig, { shopifyConnection });

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toContain("GetShopConfig");
    expect(sent.variables).toBeUndefined();
    expect(result.data).toEqual(getShopConfigExamplePayload.restMap.data);
  });

  test("fails on an HTTP error", async () => {
    nock(BASE).post(PATH).reply(401, { errors: "Invalid API key or access token" });

    await expect(invoke(getShopConfig, { shopifyConnection })).rejects.toThrow();
  });
});
