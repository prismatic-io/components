import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { MAX_LIMIT } from "../../constants";
import { listProductImagesExamplePayload } from "../../examplePayloads";
import { listProductImages } from "./listProductImages";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const PRODUCT_ID = "9876543210987";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const { images, pageInfo } = listProductImagesExamplePayload.graphql.data;

const mediaPage = (nodes: unknown[], hasNextPage: boolean, endCursor: string | null) => ({
  data: { product: { media: { nodes, pageInfo: { hasNextPage, endCursor } } } },
});

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("List Product Images", () => {
  test("turns the numeric product ID into a GID and returns the images in REST shape", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, mediaPage(images, false, pageInfo.endCursor));

    const { result } = await invoke(listProductImages, {
      shopifyConnection,
      productId: PRODUCT_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      productId: `gid://shopify/Product/${PRODUCT_ID}`,
      first: MAX_LIMIT,
    });
    expect(result.data).toEqual(listProductImagesExamplePayload.restMap.data);
  });

  test("follows every page and numbers the positions across all pages", async () => {
    const image = (id: number) => ({ id: `gid://shopify/MediaImage/${id}`, alt: `alt ${id}` });
    nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => !body.variables?.cursor)
      .reply(200, mediaPage([image(1), image(2)], true, "cursor-1"));
    nock(BASE)
      .post(
        PATH,
        (body: { variables?: Record<string, unknown> }) => body.variables?.cursor === "cursor-1",
      )
      .reply(200, mediaPage([image(3)], false, null));

    const { result } = await invoke(listProductImages, {
      shopifyConnection,
      productId: PRODUCT_ID,
    });

    expect(nock.isDone()).toBe(true);
    const listed = (result.data as { data: { images: { id: number; position: number }[] } }).data
      .images;
    expect(listed.map(({ id, position }) => ({ id, position }))).toEqual([
      { id: 1, position: 0 },
      { id: 2, position: 1 },
      { id: 3, position: 2 },
    ]);
  });

  test("fails when the product does not exist", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, { data: { product: null } });

    await expect(
      invoke(listProductImages, { shopifyConnection, productId: PRODUCT_ID }),
    ).rejects.toThrow("Attribute product not found in data.");
  });
});
