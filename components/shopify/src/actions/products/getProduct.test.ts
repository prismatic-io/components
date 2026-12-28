import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { getProductExamplePayload } from "../../examplePayloads";
import { getProduct } from "./getProduct";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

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

describe("Get Product", () => {
  test("turns the bare ID into a product GID and returns the mapped product", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getProductExamplePayload.graphql);

    const { result } = await invoke(getProduct, { shopifyConnection, productId: "1234567890123" });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: "gid://shopify/Product/1234567890123" });
    expect(result.data).toEqual(getProductExamplePayload.restMap.data);
  });

  test("fails when the API returns a GraphQL error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, { errors: [{ message: "Invalid id: 1234567890123" }] });

    await expect(
      invoke(getProduct, { shopifyConnection, productId: "1234567890123" }),
    ).rejects.toThrow("Invalid id");
  });
});
