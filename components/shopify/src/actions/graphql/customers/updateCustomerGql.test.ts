import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { updateCustomerInputs } from "../../../inputsGql";
import { updateCustomerGql } from "./updateCustomerGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const CUSTOMER_ID = "gid://shopify/Customer/207119551";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const cleanTags = updateCustomerInputs.tags.clean as (value: unknown) => string[] | undefined;

const blankInputs = {
  shopifyConnection,
  customerIdGql: CUSTOMER_ID,
  contactInfo: {} as { firstName: string; lastName: string; email: string; phone: string },
  addressListGql: undefined,
  notes: undefined,
  taxExempt: undefined,
  metafields: undefined,
  additionalFields: {},
};

const customerUpdateReply = {
  data: { customerUpdate: { customer: { id: CUSTOMER_ID }, userErrors: [] } },
};

const captureInput = () => {
  const sent: { input?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: { input?: Record<string, unknown> } }) => {
      sent.input = body.variables?.input;
      return true;
    })
    .reply(200, customerUpdateReply);
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Update Customer request", () => {
  test.each([
    ["an empty list", []],
    ["a blank value", undefined],
  ])("leaves tags out of the mutation when Tags is %s", async (_, raw) => {
    const { sent, scope } = captureInput();

    await invoke(updateCustomerGql, { ...blankInputs, tags: cleanTags(raw) });

    expect(scope.isDone()).toBe(true);
    expect(sent.input).not.toHaveProperty("tags");
  });

  test("sends every tag when Tags has values", async () => {
    const { sent, scope } = captureInput();

    await invoke(updateCustomerGql, { ...blankInputs, tags: cleanTags(["vip", "wholesale"]) });

    expect(scope.isDone()).toBe(true);
    expect(sent.input?.tags).toEqual(["vip", "wholesale"]);
  });
});
