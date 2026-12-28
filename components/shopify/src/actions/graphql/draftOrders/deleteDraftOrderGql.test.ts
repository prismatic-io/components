import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { deleteDraftOrderGqlExamplePayload } from "../../../examplePayloads";
import { deleteDraftOrderGql } from "./deleteDraftOrderGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const DRAFT_ORDER_ID = "gid://shopify/DraftOrder/276395349";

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

describe("Delete Draft Order", () => {
  test("sends the draft order ID and returns the draftOrderDelete payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { draftOrderDelete: deleteDraftOrderGqlExamplePayload.data } });

    const { result } = await invoke(deleteDraftOrderGql, {
      shopifyConnection,
      draftOrderId: DRAFT_ORDER_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ input: { id: DRAFT_ORDER_ID } });
    expect(result.data).toEqual(deleteDraftOrderGqlExamplePayload.data);
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          draftOrderDelete: {
            deletedId: null,
            userErrors: [{ field: ["id"], message: "Draft order does not exist" }],
          },
        },
      });

    await expect(
      invoke(deleteDraftOrderGql, { shopifyConnection, draftOrderId: DRAFT_ORDER_ID }),
    ).rejects.toThrow("Draft order does not exist");
    expect(scope.isDone()).toBe(true);
  });
});
