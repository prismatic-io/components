import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { createDraftOrderGqlExamplePayload } from "../../../examplePayloads";
import { createDraftOrderGql } from "./createDraftOrderGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const CUSTOMER_ID = "gid://shopify/Customer/207119551";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const lineItems = [{ title: "Custom product", originalUnitPrice: 14.99, quantity: 5 }];

const blankInputs = {
  shopifyConnection,
  customerIdGql: CUSTOMER_ID,
  lineItems,
  useCustomerAddress: true,
  note: undefined,
  taxExempt: false,
  tags: [],
  additionalFields: {},
};

const captureInput = () => {
  const sent: { input?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: { input?: Record<string, unknown> } }) => {
      sent.input = body.variables?.input;
      return true;
    })
    .reply(200, { data: { draftOrderCreate: createDraftOrderGqlExamplePayload.data } });
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Create Draft Order", () => {
  test("sends every field and returns the draftOrderCreate payload", async () => {
    const { sent, scope } = captureInput();

    const { result } = await invoke(createDraftOrderGql, {
      ...blankInputs,
      note: "Rush",
      taxExempt: true,
      tags: ["wholesale"],
      additionalFields: { email: "jane.doe@example.com" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.input).toEqual({
      customerId: CUSTOMER_ID,
      lineItems,
      useCustomerDefaultAddress: true,
      note: "Rush",
      taxExempt: true,
      tags: ["wholesale"],
      email: "jane.doe@example.com",
    });
    expect(result.data).toEqual(createDraftOrderGqlExamplePayload.data);
  });

  test("leaves the note out when the optional fields are blank", async () => {
    const { sent, scope } = captureInput();

    await invoke(createDraftOrderGql, blankInputs);

    expect(scope.isDone()).toBe(true);
    expect(sent.input).toEqual({
      customerId: CUSTOMER_ID,
      lineItems,
      useCustomerDefaultAddress: true,
      taxExempt: false,
      tags: [],
    });
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          draftOrderCreate: {
            draftOrder: null,
            userErrors: [{ field: ["lineItems"], message: "Line items can't be blank" }],
          },
        },
      });

    await expect(invoke(createDraftOrderGql, blankInputs)).rejects.toThrow(
      "Line items can't be blank",
    );
    expect(scope.isDone()).toBe(true);
  });
});
