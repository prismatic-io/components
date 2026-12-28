import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { deleteOrderGqlExamplePayload } from "../../../examplePayloads";
import { deleteOrderGql } from "./deleteOrderGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const ORDER_ID = "gid://shopify/Order/776341364";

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

describe("Delete Order", () => {
  test("sends the order ID and returns the orderDelete payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { orderDelete: deleteOrderGqlExamplePayload.data } });

    const { result } = await invoke(deleteOrderGql, { shopifyConnection, orderId: ORDER_ID });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ orderId: ORDER_ID });
    expect(result.data).toEqual(deleteOrderGqlExamplePayload.data);
  });

  test("fails with the message of a user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          orderDelete: {
            deletedId: null,
            userErrors: [{ field: ["orderId"], message: "Order does not exist" }],
          },
        },
      });

    await expect(invoke(deleteOrderGql, { shopifyConnection, orderId: ORDER_ID })).rejects.toThrow(
      "Order does not exist",
    );
  });
});
