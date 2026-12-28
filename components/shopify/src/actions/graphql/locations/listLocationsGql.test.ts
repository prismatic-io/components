import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { listLocationsGqlExamplePayload } from "../../../examplePayloads";
import { listLocationsInputs } from "../../../inputsGql";
import { listLocationsGql } from "./listLocationsGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const { data: sample } = listLocationsGqlExamplePayload;

const locationsReply = {
  data: { locations: { nodes: sample.locations, pageInfo: sample.pageInfo } },
};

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

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("List Locations", () => {
  test("sends the page size and cursor and returns the locations with pageInfo", async () => {
    const { sent, scope } = captureVariables(locationsReply);

    const { result } = await invoke(listLocationsGql, {
      shopifyConnection,
      getAlldata: false,
      pagination: { limit: 10, endCursor: "cursor-1" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 10, cursor: "cursor-1" });
    expect(result.data).toEqual(sample);
  });

  test("sends only the default page size when every optional input is left blank", async () => {
    const { sent, scope } = captureVariables(locationsReply);

    await invoke(listLocationsGql, {
      shopifyConnection,
      getAlldata: listLocationsInputs.getAlldata.clean(undefined),
      pagination: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 50 });
  });

  test("fails when Shopify rejects the request", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(401, { errors: "[API] Invalid API key or access token" });

    await expect(
      invoke(listLocationsGql, { shopifyConnection, getAlldata: false, pagination: undefined }),
    ).rejects.toThrow("Invalid API key or access token");
    expect(scope.isDone()).toBe(true);
  });
});
