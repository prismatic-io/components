import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { countCustomersGqlExamplePayload } from "../../../examplePayloads";
import { countCustomersGql } from "./countCustomersGql";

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

describe("Count Customers", () => {
  test("sends the CountCustomers query and returns the count", async () => {
    const sent: { query?: string } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { query?: string }) => {
        sent.query = body.query;
        return true;
      })
      .reply(200, { data: { customersCount: countCustomersGqlExamplePayload.data } });

    const { result } = await invoke(countCustomersGql, { shopifyConnection });

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toContain("customersCount");
    expect(result.data).toEqual(countCustomersGqlExamplePayload.data);
  });

  test("surfaces an HTTP error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(401, { errors: "[API] Invalid API key or access token" });

    await expect(invoke(countCustomersGql, { shopifyConnection })).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
