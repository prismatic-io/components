import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { createOrderGqlExamplePayload } from "../../../examplePayloads";
import { createOrderGql } from "./createOrderGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const orderData = {
  currency: "EUR",
  lineItems: [{ title: "Big Brown Bear Boots", quantity: 3 }],
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Create Order", () => {
  test("sends Order Data as the order variable and returns the orderCreate payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { orderCreate: createOrderGqlExamplePayload.data } });

    const { result } = await invoke(createOrderGql, { shopifyConnection, orderData });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ order: orderData });
    expect(result.data).toEqual(createOrderGqlExamplePayload.data);
  });

  test("fails with the message of a user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          orderCreate: {
            order: null,
            userErrors: [{ field: ["order", "lineItems"], message: "Line items are required" }],
          },
        },
      });

    await expect(invoke(createOrderGql, { shopifyConnection, orderData: {} })).rejects.toThrow(
      "Line items are required",
    );
  });
});
