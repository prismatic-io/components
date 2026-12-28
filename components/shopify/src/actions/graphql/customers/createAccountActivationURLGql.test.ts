import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { createAccountActivationURLGqlExamplePayload } from "../../../examplePayloads";
import { createAccountActivationURLGql } from "./createAccountActivationURLGql";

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

describe("Create Account Activation URL", () => {
  test("sends the customer ID and returns the activation URL payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, {
        data: {
          customerGenerateAccountActivationUrl: createAccountActivationURLGqlExamplePayload.data,
        },
      });

    const { result } = await invoke(createAccountActivationURLGql, {
      shopifyConnection,
      customerIdGql: CUSTOMER_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ customerId: CUSTOMER_ID });
    expect(result.data).toEqual(createAccountActivationURLGqlExamplePayload.data);
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          customerGenerateAccountActivationUrl: {
            accountActivationUrl: null,
            userErrors: [{ field: ["customerId"], message: "Account already enabled" }],
          },
        },
      });

    await expect(
      invoke(createAccountActivationURLGql, { shopifyConnection, customerIdGql: CUSTOMER_ID }),
    ).rejects.toThrow("Account already enabled");
    expect(scope.isDone()).toBe(true);
  });
});
