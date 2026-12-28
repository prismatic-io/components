import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { countProductImagesGqlExamplePayload } from "../../../examplePayloads";
import { countProductImagesGql } from "./countProductImagesGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const PRODUCT_ID = "gid://shopify/Product/108828309";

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

describe("Count Product Images", () => {
  test("sends the product ID and returns the product's mediaCount", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { product: { mediaCount: countProductImagesGqlExamplePayload.data } } });

    const { result } = await invoke(countProductImagesGql, {
      shopifyConnection,
      productId: PRODUCT_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ productId: PRODUCT_ID });
    expect(result.data).toEqual(countProductImagesGqlExamplePayload.data);
  });

  test("fails with a type error when the product does not exist", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, { data: { product: null } });

    await expect(
      invoke(countProductImagesGql, { shopifyConnection, productId: PRODUCT_ID }),
    ).rejects.toThrow(TypeError);
  });

  test("fails when Shopify answers with an HTTP error", async () => {
    nock(BASE).post(PATH).reply(500, { errors: "Internal Server Error" });

    await expect(
      invoke(countProductImagesGql, { shopifyConnection, productId: PRODUCT_ID }),
    ).rejects.toThrow();
  });
});
