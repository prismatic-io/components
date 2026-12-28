import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { cancelOrderGqlExamplePayload } from "../../../examplePayloads";
import { cancelOrderGql } from "./cancelOrderGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const ORDER_ID = "gid://shopify/Order/450789469";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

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

describe("Cancel Order", () => {
  test("sends every input and returns the orderCancel payload", async () => {
    const { sent, scope } = captureVariables({
      data: { orderCancel: cancelOrderGqlExamplePayload.data },
    });

    const { result } = await invoke(cancelOrderGql, {
      shopifyConnection,
      orderId: ORDER_ID,
      reason: "CUSTOMER",
      refund: true,
      restock: false,
      notifyCustomer: true,
      staffNote: "Duplicate order",
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      notifyCustomer: true,
      orderId: ORDER_ID,
      reason: "CUSTOMER",
      refund: true,
      restock: false,
      staffNote: "Duplicate order",
    });
    expect(result.data).toEqual(cancelOrderGqlExamplePayload.data);
  });

  test("leaves the optional Staff Note out when it is blank", async () => {
    const { sent, scope } = captureVariables({
      data: { orderCancel: cancelOrderGqlExamplePayload.data },
    });

    await invoke(cancelOrderGql, {
      shopifyConnection,
      orderId: ORDER_ID,
      reason: "OTHER",
      refund: false,
      restock: true,
      notifyCustomer: false,
      staffNote: undefined,
    } as never);

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      notifyCustomer: false,
      orderId: ORDER_ID,
      reason: "OTHER",
      refund: false,
      restock: true,
    });
  });

  test("fails with the message of a user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          orderCancel: {
            job: null,
            orderCancelUserErrors: [],
            userErrors: [{ field: ["orderId"], message: "Order cannot be canceled." }],
          },
        },
      });

    await expect(
      invoke(cancelOrderGql, {
        shopifyConnection,
        orderId: ORDER_ID,
        reason: "CUSTOMER",
        refund: true,
        restock: true,
        notifyCustomer: false,
        staffNote: "",
      }),
    ).rejects.toThrow("Order cannot be canceled.");
  });
});
