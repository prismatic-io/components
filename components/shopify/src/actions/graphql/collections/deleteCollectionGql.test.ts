import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { deleteCollectionGqlExamplePayload } from "../../../examplePayloads";
import { deleteCollectionGql } from "./deleteCollectionGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const COLLECTION_ID = "gid://shopify/Collection/123456789012";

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

describe("Delete Collection", () => {
  test("sends the collection ID and returns the collectionDelete payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, { data: { collectionDelete: deleteCollectionGqlExamplePayload.data } });

    const { result } = await invoke(deleteCollectionGql, {
      shopifyConnection,
      collectionId: COLLECTION_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ input: { id: COLLECTION_ID } });
    expect(result.data).toEqual(deleteCollectionGqlExamplePayload.data);
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          collectionDelete: {
            deletedCollectionId: null,
            userErrors: [{ field: ["id"], message: "Collection does not exist" }],
          },
        },
      });

    await expect(
      invoke(deleteCollectionGql, { shopifyConnection, collectionId: COLLECTION_ID }),
    ).rejects.toThrow("Collection does not exist");
    expect(scope.isDone()).toBe(true);
  });
});
