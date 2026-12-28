import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { MAX_LIMIT } from "../../../constants";
import { listCollectionsGqlExamplePayload } from "../../../examplePayloads";
import { listCollectionsInputs } from "../../../inputsGql";
import { listCollectionsGql } from "./listCollectionsGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const cleanLimit = listCollectionsInputs.pagination.inputs.limit.clean as (
  value: unknown,
) => number;

const { collections, pageInfo } = listCollectionsGqlExamplePayload.data;

const collectionsReply = { data: { collections: { nodes: collections, pageInfo } } };

const captureVariables = () => {
  const sent: { variables?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: Record<string, unknown> }) => {
      sent.variables = body.variables;
      return true;
    })
    .reply(200, collectionsReply);
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("List Collections", () => {
  test("sends Limit and the page cursor, and returns the collections with their page info", async () => {
    const { sent, scope } = captureVariables();

    const { result } = await invoke(listCollectionsGql, {
      shopifyConnection,
      getAlldata: false,
      pagination: { limit: 5, endCursor: "prev-cursor" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 5, cursor: "prev-cursor" });
    expect(result.data).toEqual(listCollectionsGqlExamplePayload.data);
  });

  test("asks for the largest page when Fetch All is on", async () => {
    const { sent, scope } = captureVariables();

    await invoke(listCollectionsGql, {
      shopifyConnection,
      getAlldata: true,
      pagination: { limit: 5, endCursor: "prev-cursor" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: MAX_LIMIT });
  });

  test("sends the default page size of 50 when Limit is blank and Fetch All is off", async () => {
    const { sent, scope } = captureVariables();

    await invoke(listCollectionsGql, {
      shopifyConnection,
      getAlldata: false,
      pagination: { limit: cleanLimit(""), endCursor: undefined },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 50 });
  });

  test("sends the default page size of 50 when Pagination is left out", async () => {
    const { sent, scope } = captureVariables();

    await invoke(listCollectionsGql, {
      shopifyConnection,
      getAlldata: false,
      pagination: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 50 });
  });

  test("surfaces an HTTP error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(401, { errors: "[API] Invalid API key or access token" });

    await expect(
      invoke(listCollectionsGql, {
        shopifyConnection,
        getAlldata: false,
        pagination: { limit: 5, endCursor: undefined },
      }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
