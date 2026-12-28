import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { getVariantGqlExamplePayload } from "../../../examplePayloads";
import { getVariantGql } from "./getVariantGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const VARIANT_ID = "gid://shopify/ProductVariant/43729076";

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

describe("Get Variant", () => {
  test("sends the variant ID and returns the response data untouched", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getVariantGqlExamplePayload);

    const { result } = await invoke(getVariantGql, { shopifyConnection, variantId: VARIANT_ID });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: VARIANT_ID });
    expect(result).toEqual(getVariantGqlExamplePayload);
  });

  test("returns a null variant rather than failing when the variant does not exist", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, { data: { productVariant: null } });

    const { result } = await invoke(getVariantGql, { shopifyConnection, variantId: VARIANT_ID });

    expect(result).toEqual({ data: { productVariant: null } });
  });

  test("fails on a GraphQL error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, { errors: [{ message: "Invalid global id" }] });

    await expect(
      invoke(getVariantGql, { shopifyConnection, variantId: "not-a-gid" }),
    ).rejects.toThrow("Invalid global id");
  });
});
