import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { deleteProductImageGqlExamplePayload } from "../../../examplePayloads";
import { deleteProductImageGql } from "./deleteProductImageGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const PRODUCT_ID = "gid://shopify/Product/108828309";
const IMAGE_ID = "gid://shopify/MediaImage/730211239";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const inputs = { shopifyConnection, productId: PRODUCT_ID, imageId: IMAGE_ID };

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Delete Product Image", () => {
  test("sends the image as a one-item media list and returns the productDeleteMedia payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { productDeleteMedia: deleteProductImageGqlExamplePayload.data } });

    const { result } = await invoke(deleteProductImageGql, inputs);

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ productId: PRODUCT_ID, mediaIds: [IMAGE_ID] });
    expect(result.data).toEqual(deleteProductImageGqlExamplePayload.data);
  });

  test("returns media user errors as data instead of failing", async () => {
    const reply = {
      deletedMediaIds: null,
      deletedProductImageIds: null,
      mediaUserErrors: [{ field: ["mediaIds"], message: "Media does not exist" }],
    };
    nock(BASE)
      .post(PATH)
      .reply(200, { data: { productDeleteMedia: reply } });

    const { result } = await invoke(deleteProductImageGql, inputs);

    expect(result.data).toEqual(reply);
  });

  test("fails when Shopify answers with an HTTP error", async () => {
    nock(BASE).post(PATH).reply(500, { errors: "Internal Server Error" });

    await expect(invoke(deleteProductImageGql, inputs)).rejects.toThrow();
  });
});
