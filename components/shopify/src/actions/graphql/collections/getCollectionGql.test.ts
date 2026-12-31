import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { getCollectionGqlExamplePayload } from "../../../examplePayloads";
import { getCollectionInputs } from "../../../inputsGql";
import { getCollectionGql } from "./getCollectionGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const COLLECTION_ID = "gid://shopify/Collection/841564295";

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

describe("Get Collection", () => {
  test("sends the collection ID and returns the response data", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, getCollectionGqlExamplePayload);

    const { result } = await invoke(getCollectionGql, {
      shopifyConnection,
      collectionId: COLLECTION_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: COLLECTION_ID });
    expect(result.data).toEqual(getCollectionGqlExamplePayload.data);
  });

  test("Collection ID turns a collection number into a GID and keeps a GID as it is", () => {
    expect(getCollectionInputs.collectionId.clean("841564295")).toBe(COLLECTION_ID);
    expect(getCollectionInputs.collectionId.clean(COLLECTION_ID)).toBe(COLLECTION_ID);
  });

  test("surfaces an HTTP error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(401, { errors: "[API] Invalid API key or access token" });

    await expect(
      invoke(getCollectionGql, { shopifyConnection, collectionId: COLLECTION_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
