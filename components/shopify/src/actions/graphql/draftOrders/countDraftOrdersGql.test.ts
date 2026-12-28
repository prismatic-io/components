import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { countDraftOrdersGqlExamplePayload } from "../../../examplePayloads";
import { countDraftOrdersGql } from "./countDraftOrdersGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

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

describe("Count Draft Orders", () => {
  test("sends the CountDraftOrders query to the unstable API and returns the count", async () => {
    const sent: { query?: string } = {};
    const scope = nock(BASE)
      .post("/admin/api/unstable/graphql.json", (body: { query?: string }) => {
        sent.query = body.query;
        return true;
      })
      .reply(200, { data: { draftOrdersCount: countDraftOrdersGqlExamplePayload.data } });

    const { result } = await invoke(countDraftOrdersGql, { shopifyConnection });

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toContain("draftOrdersCount");
    expect(result.data).toEqual(countDraftOrdersGqlExamplePayload.data);
  });

  test("surfaces an HTTP error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(401, { errors: "[API] Invalid API key or access token" });

    await expect(invoke(countDraftOrdersGql, { shopifyConnection })).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
