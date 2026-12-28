import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { closeOrderGqlExamplePayload } from "../../../examplePayloads";
import { closeOrderGql } from "./closeOrderGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const ORDER_ID = "gid://shopify/Order/450789469";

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

describe("Close Order", () => {
  test("sends the order ID as the close input and returns the orderClose payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { orderClose: closeOrderGqlExamplePayload.data } });

    const { result } = await invoke(closeOrderGql, { shopifyConnection, orderId: ORDER_ID });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ input: { id: ORDER_ID } });
    expect(result.data).toEqual(closeOrderGqlExamplePayload.data);
  });

  test("fails with the message of a user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          orderClose: { order: null, userErrors: [{ field: ["id"], message: "Order not found" }] },
        },
      });

    await expect(invoke(closeOrderGql, { shopifyConnection, orderId: ORDER_ID })).rejects.toThrow(
      "Order not found",
    );
  });
});
