import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { completeDraftOrderGqlExamplePayload } from "../../../examplePayloads";
import { completeDraftOrderGql } from "./completeDraftOrderGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const DRAFT_ORDER_ID = "gid://shopify/DraftOrder/1234567890123";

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

describe("Complete Draft Order", () => {
  test("sends the draft order ID and returns the draftOrderComplete payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { draftOrderComplete: completeDraftOrderGqlExamplePayload.data } });

    const { result } = await invoke(completeDraftOrderGql, {
      shopifyConnection,
      draftOrderId: DRAFT_ORDER_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: DRAFT_ORDER_ID });
    expect(result.data).toEqual(completeDraftOrderGqlExamplePayload.data);
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          draftOrderComplete: {
            draftOrder: null,
            userErrors: [{ field: ["id"], message: "Draft order has already been completed" }],
          },
        },
      });

    await expect(
      invoke(completeDraftOrderGql, { shopifyConnection, draftOrderId: DRAFT_ORDER_ID }),
    ).rejects.toThrow("Draft order has already been completed");
    expect(scope.isDone()).toBe(true);
  });
});
