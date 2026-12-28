import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { createVariantGqlExamplePayload } from "../../../examplePayloads";
import { createVariantGql } from "./createVariantGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const PRODUCT_ID = "gid://shopify/Product/20995642";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const variant = {
  price: 14.99,
  optionValues: [{ name: "Golden", optionId: "gid://shopify/ProductOption/328272167" }],
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Create Variant", () => {
  test("sends the product ID and the variant as a one-item list, returning the bulk payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { productVariantsBulkCreate: createVariantGqlExamplePayload.data } });

    const { result } = await invoke(createVariantGql, {
      shopifyConnection,
      productId: PRODUCT_ID,
      variant,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ productId: PRODUCT_ID, variants: [variant] });
    expect(result).toEqual(createVariantGqlExamplePayload);
  });

  test("fails with the message of each user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          productVariantsBulkCreate: {
            productVariants: [],
            userErrors: [{ field: ["variants", "0"], message: "Option value already exists" }],
          },
        },
      });

    await expect(
      invoke(createVariantGql, { shopifyConnection, productId: PRODUCT_ID, variant }),
    ).rejects.toThrow("Option value already exists");
  });
});
