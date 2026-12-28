import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { getCustomerExamplePayload } from "../../examplePayloads";
import { getCustomer } from "./getCustomer";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const captureVariables = (reply: unknown) => {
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

describe("Get Customer", () => {
  test("turns a bare numeric ID into a customer GID", async () => {
    const { sent, scope } = captureVariables(getCustomerExamplePayload.graphql);

    await invoke(getCustomer, { shopifyConnection, customerId: "8000000000000" });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: "gid://shopify/Customer/8000000000000" });
  });

  test("returns the customer mapped to the REST shape", async () => {
    captureVariables(getCustomerExamplePayload.graphql);

    const { result } = await invoke(getCustomer, {
      shopifyConnection,
      customerId: "8000000000000",
    });

    expect(result.data).toEqual(getCustomerExamplePayload.restMap.data);
  });

  test("fails with a not found error when the customer does not exist", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { data: { customer: null } });

    await expect(invoke(getCustomer, { shopifyConnection, customerId: "404" })).rejects.toThrow(
      "Customer gid://shopify/Customer/404 not found.",
    );
    expect(scope.isDone()).toBe(true);
  });
});
