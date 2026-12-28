import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { getOrderExamplePayload } from "../../examplePayloads";
import { getOrder } from "./getOrder";

const BASE = "https://test-store.myshopify.com";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const captureRequest = (status: number, reply: object) => {
  const sent: { path?: string; token?: string | string[] } = {};
  const scope = nock(BASE)
    .get((path) => {
      sent.path = path;
      return true;
    })
    .reply(status, function () {
      sent.token = this.req.headers["x-shopify-access-token"];
      return reply;
    });
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Get Order (Deprecated)", () => {
  test("requests the order by ID and returns the response body", async () => {
    const { sent, scope } = captureRequest(200, getOrderExamplePayload.data);

    const { result } = await invoke(getOrder, { shopifyConnection, orderId: "450789469" });

    expect(scope.isDone()).toBe(true);
    expect(sent.path).toMatch(/^\/admin\/api\/[^/]+\/orders\/450789469$/);
    expect(sent.token).toBe("shpat_test");
    expect(result.data).toEqual(getOrderExamplePayload.data);
  });

  test("encodes an order ID with path characters so it cannot change the endpoint", async () => {
    const { sent, scope } = captureRequest(200, getOrderExamplePayload.data);

    await invoke(getOrder, { shopifyConnection, orderId: "1/../../shop?fields=id#x" });

    expect(scope.isDone()).toBe(true);
    expect(sent.path).toMatch(
      /^\/admin\/api\/[^/]+\/orders\/1%2F\.\.%2F\.\.%2Fshop%3Ffields%3Did%23x$/,
    );
  });

  test("fails when Shopify answers with an HTTP error", async () => {
    captureRequest(404, { errors: "Not Found" });

    await expect(invoke(getOrder, { shopifyConnection, orderId: "450789469" })).rejects.toThrow();
  });
});
