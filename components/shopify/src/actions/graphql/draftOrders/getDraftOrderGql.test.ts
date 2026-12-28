import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { getDraftOrderGqlExamplePayload } from "../../../examplePayloads";
import { getDraftOrderGql } from "./getDraftOrderGql";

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

describe("Get Draft Order", () => {
  test("sends the draft order ID and returns the response data", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getDraftOrderGqlExamplePayload);

    const { result } = await invoke(getDraftOrderGql, {
      shopifyConnection,
      draftOrderId: DRAFT_ORDER_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: DRAFT_ORDER_ID });
    expect(result.data).toEqual(getDraftOrderGqlExamplePayload.data);
  });

  test("surfaces an HTTP error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(401, { errors: "[API] Invalid API key or access token" });

    await expect(
      invoke(getDraftOrderGql, { shopifyConnection, draftOrderId: DRAFT_ORDER_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
