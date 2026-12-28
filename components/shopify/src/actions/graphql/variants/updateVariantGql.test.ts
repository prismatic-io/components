import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { updateVariantGqlExamplePayload } from "../../../examplePayloads";
import { updateVariantGql } from "./updateVariantGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const PRODUCT_ID = "gid://shopify/Product/20995642";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const updateVariant = { id: "gid://shopify/ProductVariant/1070325177", price: "100.57" };

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Update Variant", () => {
  test("sends the product ID and the update as a one-item list, returning the bulk payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { productVariantsBulkUpdate: updateVariantGqlExamplePayload.data } });

    const { result } = await invoke(updateVariantGql, {
      shopifyConnection,
      productId: PRODUCT_ID,
      updateVariant,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ productId: PRODUCT_ID, variants: [updateVariant] });
    expect(result).toEqual(updateVariantGqlExamplePayload);
  });

  test("fails with the message of each user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          productVariantsBulkUpdate: {
            product: null,
            productVariants: [],
            userErrors: [{ field: ["variants", "0", "price"], message: "Price is invalid" }],
          },
        },
      });

    await expect(
      invoke(updateVariantGql, { shopifyConnection, productId: PRODUCT_ID, updateVariant }),
    ).rejects.toThrow("Price is invalid");
  });
});
