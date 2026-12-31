import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { getProductImageGqlExamplePayload } from "../../../examplePayloads";
import { getProductImageInputs } from "../../../inputsGql";
import { getProductImageGql } from "./getProductImageGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const PRODUCT_ID = "gid://shopify/Product/108828309";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const { image } = getProductImageGqlExamplePayload.data;

const captureVariables = (reply: object) => {
  const sent: { variables?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: Record<string, unknown> }) => {
      sent.variables = body.variables;
      return true;
    })
    .reply(200, reply);
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Get Product Image", () => {
  test("searches the product's media by image ID and returns the first match", async () => {
    const { sent, scope } = captureVariables({
      data: { product: { media: { nodes: [image] } } },
    });

    const { result } = await invoke(getProductImageGql, {
      shopifyConnection,
      productId: PRODUCT_ID,
      imageId: "32285801283737",
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ productId: PRODUCT_ID, query: "id:32285801283737" });
    expect(result.data).toEqual(getProductImageGqlExamplePayload.data);
  });

  test("returns a null image when no media matches", async () => {
    captureVariables({ data: { product: { media: { nodes: [] } } } });

    const { result } = await invoke(getProductImageGql, {
      shopifyConnection,
      productId: PRODUCT_ID,
      imageId: "1",
    });

    expect(result.data).toEqual({ image: null });
  });

  test("rejects an Image ID with search syntax before it reaches the media query", () => {
    expect(() => getProductImageInputs.imageId.clean('1 OR alt:"x" status:READY')).toThrow(
      "Image ID must be a numeric ID or a Shopify GID, such as 108828309 or gid://shopify/MediaImage/108828309.",
    );
  });

  test("reduces a media image GID to its numeric ID for the media query", () => {
    expect(getProductImageInputs.imageId.clean("gid://shopify/MediaImage/916933471")).toBe(
      "916933471",
    );
  });

  test("fails with a type error when the product does not exist", async () => {
    captureVariables({ data: { product: null } });

    await expect(
      invoke(getProductImageGql, { shopifyConnection, productId: PRODUCT_ID, imageId: "1" }),
    ).rejects.toThrow(TypeError);
  });

  test("fails when Shopify answers with an HTTP error", async () => {
    nock(BASE).post(PATH).reply(500, { errors: "Internal Server Error" });

    await expect(
      invoke(getProductImageGql, { shopifyConnection, productId: PRODUCT_ID, imageId: "1" }),
    ).rejects.toThrow();
  });
});
