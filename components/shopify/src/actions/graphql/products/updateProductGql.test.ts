import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { updateProductGqlExamplePayload } from "../../../examplePayloads";
import { updateProductGql } from "./updateProductGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const PRODUCT_ID = "gid://shopify/Product/912855135";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const blankInputs = {
  shopifyConnection,
  productId: PRODUCT_ID,
  title: undefined,
  descriptionHtml: undefined,
  productType: undefined,
  vendor: undefined,
  productStatus: undefined,
  imageUrl: undefined,
  imageAlt: undefined,
  tags: undefined,
  additionalFields: {},
};

const captureVariables = () => {
  const sent: { variables?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: Record<string, unknown> }) => {
      sent.variables = body.variables;
      return true;
    })
    .reply(200, { data: { productUpdate: updateProductGqlExamplePayload.data } });
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Update Product", () => {
  test("sends every input, the image as media, and returns the productUpdate payload", async () => {
    const { sent, scope } = captureVariables();

    const { result } = await invoke(updateProductGql, {
      ...blankInputs,
      title: "Helmet Nova",
      descriptionHtml: "<p>Helmet</p>",
      productType: "Helmet",
      vendor: "Nova",
      productStatus: "DRAFT",
      imageUrl: "https://example.com/helmet.png",
      imageAlt: "Gray helmet for bikers",
      tags: ["Bikes"],
      additionalFields: { handle: "helmet-nova" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      input: {
        id: PRODUCT_ID,
        title: "Helmet Nova",
        descriptionHtml: "<p>Helmet</p>",
        vendor: "Nova",
        productType: "Helmet",
        status: "DRAFT",
        tags: ["Bikes"],
        handle: "helmet-nova",
      },
      media: [
        {
          originalSource: "https://example.com/helmet.png",
          alt: "Gray helmet for bikers",
          mediaContentType: "IMAGE",
        },
      ],
    });
    expect(result).toEqual(updateProductGqlExamplePayload);
  });

  test("sends only the product ID when every optional input is blank", async () => {
    const { sent, scope } = captureVariables();

    await invoke(updateProductGql, blankInputs);

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ input: { id: PRODUCT_ID } });
  });

  test("fails with the message of each user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          productUpdate: {
            product: null,
            userErrors: [{ field: ["id"], message: "Product does not exist" }],
          },
        },
      });

    await expect(invoke(updateProductGql, blankInputs)).rejects.toThrow("Product does not exist");
  });
});
