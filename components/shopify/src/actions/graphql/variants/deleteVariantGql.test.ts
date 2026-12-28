import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { deleteVariantGqlExamplePayload } from "../../../examplePayloads";
import { deleteVariantGql } from "./deleteVariantGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const PRODUCT_ID = "gid://shopify/Product/20995642";
const VARIANT_ID = "gid://shopify/ProductVariant/1070325177";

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

describe("Delete Variant", () => {
  test("sends the product ID and the variant ID as a one-item list, returning the bulk payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { productVariantsBulkDelete: deleteVariantGqlExamplePayload.data } });

    const { result } = await invoke(deleteVariantGql, {
      shopifyConnection,
      productId: PRODUCT_ID,
      variantId: VARIANT_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ productId: PRODUCT_ID, variantsIds: [VARIANT_ID] });
    expect(result).toEqual(deleteVariantGqlExamplePayload);
  });

  test("fails with the message of each user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          productVariantsBulkDelete: {
            product: null,
            userErrors: [{ field: ["variantsIds"], message: "Variant does not exist" }],
          },
        },
      });

    await expect(
      invoke(deleteVariantGql, { shopifyConnection, productId: PRODUCT_ID, variantId: VARIANT_ID }),
    ).rejects.toThrow("Variant does not exist");
  });
});
