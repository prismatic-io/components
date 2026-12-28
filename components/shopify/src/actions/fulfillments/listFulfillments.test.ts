import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { MAX_FULFILLMENTS_PER_ORDER } from "../../constants";
import { listFulfillments } from "./listFulfillments";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const captureVariables = () => {
  const sent: { variables?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: Record<string, unknown> }) => {
      sent.variables = body.variables;
      return true;
    })
    .reply(200, { data: { order: { fulfillments: [] } } });
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("List Fulfillments request", () => {
  test.each([
    ["Limit is set", { getAlldata: false, pagination: { limit: "5", pageInfo: "" } }],
    ["Fetch All is on", { getAlldata: true, pagination: { limit: "", pageInfo: "" } }],
  ])("asks for every fulfillment of the order when %s", async (_, paging) => {
    const { sent, scope } = captureVariables();

    const { result } = await invoke(listFulfillments, {
      shopifyConnection,
      orderId: "450789469",
      ...paging,
    } as never);

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      orderId: "gid://shopify/Order/450789469",
      first: MAX_FULFILLMENTS_PER_ORDER,
    });
    expect(result.data).toEqual({ data: { fulfillments: [] } });
  });

  test("fails with a not found error when the order does not exist", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { data: { order: null } });

    await expect(
      invoke(listFulfillments, { shopifyConnection, orderId: "450789469" } as never),
    ).rejects.toThrow("Order gid://shopify/Order/450789469 not found.");
    expect(scope.isDone()).toBe(true);
  });
});
