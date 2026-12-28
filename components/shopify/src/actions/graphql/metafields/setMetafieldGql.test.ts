import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { setMetafieldGqlExamplePayload } from "../../../examplePayloads";
import { setMetafieldGql } from "./setMetafieldGql";

const BASE = "https://test-store.myshopify.com";
const PATH = "/admin/api/unstable/graphql.json";
const OWNER_ID = "gid://shopify/Product/20995642";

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

const setReply = { data: { metafieldsSet: setMetafieldGqlExamplePayload.data } };

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Set Metafield", () => {
  test("sends one metafield to the unstable API and returns the metafieldsSet payload", async () => {
    const { sent, scope } = captureVariables(setReply);

    const { result } = await invoke(setMetafieldGql, {
      shopifyConnection,
      key: "myKey",
      value: "myValue",
      ownerId: OWNER_ID,
      type: "single_line_text_field",
      namespace: "global",
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      metafields: [
        {
          key: "myKey",
          namespace: "global",
          ownerId: OWNER_ID,
          type: "single_line_text_field",
          value: "myValue",
        },
      ],
    });
    expect(result.data).toEqual(setMetafieldGqlExamplePayload.data);
  });

  test("leaves Type and Namespace out when they are blank", async () => {
    const { sent, scope } = captureVariables(setReply);

    await invoke(setMetafieldGql, {
      shopifyConnection,
      key: "myKey",
      value: "myValue",
      ownerId: OWNER_ID,
      type: undefined,
      namespace: undefined,
    } as never);

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      metafields: [{ key: "myKey", ownerId: OWNER_ID, value: "myValue" }],
    });
  });

  test("fails with the message of a user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          metafieldsSet: {
            metafields: [],
            userErrors: [{ field: ["metafields", "0", "type"], message: "Type can't be blank" }],
          },
        },
      });

    await expect(
      invoke(setMetafieldGql, {
        shopifyConnection,
        key: "myKey",
        value: "myValue",
        ownerId: OWNER_ID,
        type: "",
        namespace: "",
      }),
    ).rejects.toThrow("Type can't be blank");
  });
});
