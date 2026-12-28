import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { countVariantsGqlExamplePayload } from "../../../examplePayloads";
import { countVariantsGql } from "./countVariantsGql";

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

describe("Count Variants", () => {
  test("sends the CountVariants query without variables and returns the count", async () => {
    const sent: { query?: string; variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { query?: string; variables?: Record<string, unknown> }) => {
        sent.query = body.query;
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { productVariantsCount: countVariantsGqlExamplePayload.data } });

    const { result } = await invoke(countVariantsGql, { shopifyConnection });

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toContain("productVariantsCount");
    expect(sent.variables).toBeUndefined();
    expect(result).toEqual(countVariantsGqlExamplePayload);
  });

  test("fails on an HTTP error", async () => {
    nock(BASE).post(PATH).reply(401, { errors: "Invalid API key or access token" });

    await expect(invoke(countVariantsGql, { shopifyConnection })).rejects.toThrow();
  });
});
