import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { deleteMetafieldGqlExamplePayload } from "../../../examplePayloads";
import { deleteMetafieldGql } from "./deleteMetafieldGql";

const BASE = "https://test-store.myshopify.com";
const PATH = "/admin/api/unstable/graphql.json";
const OWNER_ID = "gid://shopify/Product/20995642";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const inputs = { shopifyConnection, key: "today", ownerId: OWNER_ID, namespace: "inventory" };

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Delete Metafield", () => {
  test("sends one metafield identifier to the unstable API and returns the metafieldsDelete payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { metafieldsDelete: deleteMetafieldGqlExamplePayload.data } });

    const { result } = await invoke(deleteMetafieldGql, inputs);

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      metafields: [{ ownerId: OWNER_ID, namespace: "inventory", key: "today" }],
    });
    expect(result.data).toEqual(deleteMetafieldGqlExamplePayload.data);
  });

  test("fails with the message of a user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          metafieldsDelete: {
            deletedMetafields: [],
            userErrors: [{ field: ["metafields", "0", "ownerId"], message: "Owner not found" }],
          },
        },
      });

    await expect(invoke(deleteMetafieldGql, inputs)).rejects.toThrow("Owner not found");
  });
});
