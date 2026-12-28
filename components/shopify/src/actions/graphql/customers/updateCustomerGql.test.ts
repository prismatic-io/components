import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { updateCustomerGqlExamplePayload } from "../../../examplePayloads";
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

  test("sends only the customer ID when every optional field is blank", async () => {
    const { sent, scope } = captureInput();

    await invoke(updateCustomerGql, { ...blankInputs, tags: undefined });

    expect(scope.isDone()).toBe(true);
    expect(sent.input).toEqual({ id: CUSTOMER_ID });
  });

  test("sends every field and returns the customerUpdate payload", async () => {
    const sent: { input?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: { input?: Record<string, unknown> } }) => {
        sent.input = body.variables?.input;
        return true;
      })
      .reply(200, { data: { customerUpdate: updateCustomerGqlExamplePayload.data } });

    const { result } = await invoke(updateCustomerGql, {
      ...blankInputs,
      contactInfo: {
        firstName: "Jane",
        lastName: "Doe",
        email: "jane.doe@example.com",
        phone: "+16135550135",
      },
      addressListGql: [{ address1: "1 Main St", city: "Ottawa" }],
      notes: "VIP",
      taxExempt: true,
      metafields: [
        { namespace: "custom", key: "tier", value: "gold", type: "single_line_text_field" },
      ],
      tags: ["vip"],
      additionalFields: { acceptsMarketing: true },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.input).toEqual({
      id: CUSTOMER_ID,
      firstName: "Jane",
      lastName: "Doe",
      email: "jane.doe@example.com",
      phone: "+16135550135",
      addresses: [{ address1: "1 Main St", city: "Ottawa" }],
      note: "VIP",
      taxExempt: true,
      metafields: [
        { namespace: "custom", key: "tier", value: "gold", type: "single_line_text_field" },
      ],
      tags: ["vip"],
      acceptsMarketing: true,
    });
    expect(result.data).toEqual(updateCustomerGqlExamplePayload.data);
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          customerUpdate: {
            customer: null,
            userErrors: [{ field: ["email"], message: "Email has already been taken" }],
          },
        },
      });

    await expect(invoke(updateCustomerGql, { ...blankInputs, tags: undefined })).rejects.toThrow(
      "Email has already been taken",
    );
    expect(scope.isDone()).toBe(true);
  });

  test("sends every tag when Tags has values", async () => {
    const { sent, scope } = captureInput();

    await invoke(updateCustomerGql, { ...blankInputs, tags: cleanTags(["vip", "wholesale"]) });

    expect(scope.isDone()).toBe(true);
    expect(sent.input?.tags).toEqual(["vip", "wholesale"]);
  });
});
