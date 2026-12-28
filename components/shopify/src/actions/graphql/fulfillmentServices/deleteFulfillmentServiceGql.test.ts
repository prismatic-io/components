import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { deleteFulfillmentServiceGqlExamplePayload } from "../../../examplePayloads";
import { deleteFulfillmentServiceGql } from "./deleteFulfillmentServiceGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const SERVICE_ID = "gid://shopify/FulfillmentService/198258461";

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

describe("Delete Fulfillment Service", () => {
  test("sends the service ID and returns the fulfillmentServiceDelete payload", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, {
        data: { fulfillmentServiceDelete: deleteFulfillmentServiceGqlExamplePayload.data },
      });

    const { result } = await invoke(deleteFulfillmentServiceGql, {
      shopifyConnection,
      fulfillmentServiceId: SERVICE_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: SERVICE_ID });
    expect(result.data).toEqual(deleteFulfillmentServiceGqlExamplePayload.data);
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          fulfillmentServiceDelete: {
            deletedId: null,
            userErrors: [{ field: ["id"], message: "Fulfillment service not found" }],
          },
        },
      });

    await expect(
      invoke(deleteFulfillmentServiceGql, { shopifyConnection, fulfillmentServiceId: SERVICE_ID }),
    ).rejects.toThrow("Fulfillment service not found");
    expect(scope.isDone()).toBe(true);
  });
});
