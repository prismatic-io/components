import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { deleteProductGqlExamplePayload } from "../../../examplePayloads";
import { deleteProductGql } from "./deleteProductGql";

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

describe("Delete Product", () => {
  test("sends the product ID and returns the productDelete payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { productDelete: deleteProductGqlExamplePayload.data } });

    const { result } = await invoke(deleteProductGql, { shopifyConnection, productId: PRODUCT_ID });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ input: { id: PRODUCT_ID } });
    expect(result).toEqual(deleteProductGqlExamplePayload);
  });

  test("fails with the message of each user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          productDelete: {
            deletedProductId: null,
            userErrors: [{ field: ["id"], message: "Product does not exist" }],
          },
        },
      });

    await expect(
      invoke(deleteProductGql, { shopifyConnection, productId: PRODUCT_ID }),
    ).rejects.toThrow("Product does not exist");
  });
});
