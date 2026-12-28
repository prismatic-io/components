import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { createProductImageGqlExamplePayload } from "../../../examplePayloads";
import { createProductImageGql } from "./createProductImageGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const PRODUCT_ID = "gid://shopify/Product/108828309";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const inputs = {
  shopifyConnection,
  productId: PRODUCT_ID,
  imageURL: "https://example.com/image.jpg",
  imageAlt: "Alt text.",
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Create Product Image", () => {
  test("sends the product, URL and alt text and returns the productCreateMedia payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { productCreateMedia: createProductImageGqlExamplePayload.data } });

    const { result } = await invoke(createProductImageGql, inputs);

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      id: PRODUCT_ID,
      originalSource: "https://example.com/image.jpg",
      alt: "Alt text.",
    });
    expect(result.data).toEqual(createProductImageGqlExamplePayload.data);
  });

  test("returns media user errors as data instead of failing", async () => {
    const mediaUserErrors = [{ field: ["media", "0", "originalSource"], message: "Invalid URL" }];
    nock(BASE)
      .post(PATH)
      .reply(200, { data: { productCreateMedia: { media: [], mediaUserErrors } } });

    const { result } = await invoke(createProductImageGql, inputs);

    expect(result.data).toEqual({ media: [], mediaUserErrors });
  });

  test("fails when Shopify answers with an HTTP error", async () => {
    nock(BASE).post(PATH).reply(500, { errors: "Internal Server Error" });

    await expect(invoke(createProductImageGql, inputs)).rejects.toThrow();
  });
});
