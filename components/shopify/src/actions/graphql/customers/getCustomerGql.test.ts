import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { getCustomerGql } from "./getCustomerGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const CUSTOMER_ID = "gid://shopify/Customer/207119551";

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

describe("Get Customer", () => {
  test("fails with a not found error when the customer does not exist", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { data: { customer: null } });

    await expect(
      invoke(getCustomerGql, { shopifyConnection, customerIdGql: CUSTOMER_ID }),
    ).rejects.toThrow(`Customer ${CUSTOMER_ID} not found.`);
    expect(scope.isDone()).toBe(true);
  });

  test("returns the customer with its numeric ID when it exists", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, { data: { customer: { id: CUSTOMER_ID, email: "jane.doe@example.com" } } });

    const { result } = await invoke(getCustomerGql, {
      shopifyConnection,
      customerIdGql: CUSTOMER_ID,
    });

    expect(result.data.customer).toMatchObject({ id: 207119551, email: "jane.doe@example.com" });
  });
});
