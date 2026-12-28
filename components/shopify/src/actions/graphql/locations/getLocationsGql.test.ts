import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { getLocationsGqlExamplePayload } from "../../../examplePayloads";
import { getLocationsGql } from "./getLocationsGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const LOCATION_ID = "gid://shopify/Location/12345678901";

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

describe("Get Location", () => {
  test("sends the location ID and returns the query data", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getLocationsGqlExamplePayload);

    const { result } = await invoke(getLocationsGql, {
      shopifyConnection,
      locationId: LOCATION_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: LOCATION_ID });
    expect(result.data).toEqual(getLocationsGqlExamplePayload.data);
  });

  test("fails when Shopify returns a GraphQL error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { errors: [{ message: "Invalid global id" }] });

    await expect(
      invoke(getLocationsGql, { shopifyConnection, locationId: LOCATION_ID }),
    ).rejects.toThrow("Invalid global id");
    expect(scope.isDone()).toBe(true);
  });
});
