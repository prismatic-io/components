import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { deleteCustomerGqlExamplePayload } from "../../../examplePayloads";
import { deleteCustomerGql } from "./deleteCustomerGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const CUSTOMER_ID = "gid://shopify/Customer/105906728";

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

describe("Delete Customer", () => {
  test("sends the customer ID and returns an empty object", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { customerDelete: deleteCustomerGqlExamplePayload.graphql.data } });

    const { result } = await invoke(deleteCustomerGql, {
      shopifyConnection,
      customerIdGql: CUSTOMER_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: CUSTOMER_ID });
    expect(result.data).toEqual(deleteCustomerGqlExamplePayload.restMap.data);
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          customerDelete: {
            deletedCustomerId: null,
            userErrors: [{ field: ["id"], message: "Customer can't be found" }],
          },
        },
      });

    await expect(
      invoke(deleteCustomerGql, { shopifyConnection, customerIdGql: CUSTOMER_ID }),
    ).rejects.toThrow("Customer can't be found");
    expect(scope.isDone()).toBe(true);
  });
});
