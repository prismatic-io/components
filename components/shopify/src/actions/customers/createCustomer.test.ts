import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { createCustomerGqlExamplePayload } from "../../examplePayloads";
import { createCustomerInputs } from "../../inputs";
import { createCustomer } from "./createCustomer";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const cleanMetafields = createCustomerInputs.additionalFields.inputs.metafields.clean as (
  value: unknown,
) => unknown[] | undefined;

const metafieldList = [
  { key: "myKey", value: "myValue", type: "single_line_text_field", namespace: "global" },
];

const baseInputs = {
  shopifyConnection,
  firstName: "Jane",
  lastName: "Doe",
  email: "jane.doe@example.com",
  addressList: [{ address1: "1 Main St", city: "Ottawa" }],
  verifiedEmail: undefined,
  fieldValues: undefined,
  tags: undefined,
};

const customerCreateReply = {
  data: { customerCreate: createCustomerGqlExamplePayload.graphql.data },
};

const captureInput = () => {
  const sent: { input?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: { input?: Record<string, unknown> } }) => {
      sent.input = body.variables?.input;
      return true;
    })
    .reply(200, customerCreateReply);
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Create Customer request", () => {
  test("sends every metafield from Additional Fields", async () => {
    const { sent, scope } = captureInput();

    await invoke(createCustomer, {
      ...baseInputs,
      additionalFields: { metafields: cleanMetafields(JSON.stringify(metafieldList)) } as never,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.input?.metafields).toEqual(metafieldList);
  });

  test.each([
    ["a blank value", undefined],
    ["an empty string", ""],
  ])("leaves metafields out of the mutation when Metafields is %s", async (_, raw) => {
    const { sent, scope } = captureInput();

    await invoke(createCustomer, {
      ...baseInputs,
      additionalFields: { metafields: cleanMetafields(raw) } as never,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.input).not.toHaveProperty("metafields");
  });

  test("does not send Verified Email, Values or Currency Format", async () => {
    const { sent, scope } = captureInput();

    await invoke(createCustomer, {
      ...baseInputs,
      verifiedEmail: true,
      fieldValues: { loyalty: "gold" },
      additionalFields: { currency: "USD" } as never,
    } as never);

    expect(scope.isDone()).toBe(true);
    expect(sent.input).not.toHaveProperty("verifiedEmail");
    expect(sent.input).not.toHaveProperty("currency");
    expect(sent.input).not.toHaveProperty("loyalty");
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          customerCreate: {
            customer: null,
            userErrors: [{ field: ["email"], message: "Email has already been taken" }],
          },
        },
      });

    await expect(invoke(createCustomer, baseInputs as never)).rejects.toThrow(
      "Email has already been taken",
    );
    expect(scope.isDone()).toBe(true);
  });
});
