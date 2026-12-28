import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { createWebhookGqlExamplePayload } from "../../examplePayloads";
import { createWebhook } from "./createWebhook";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const POST_URL = "https://example.com/trigger/SW5zdGFuY2VGbG93Q29uZmlnOmV4YW1wbGVfaWQ=";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const inputs = {
  shopifyConnection,
  webhookTopic: ["carts/create"],
  postUrl: POST_URL,
  webhookFormat: "json",
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Create Webhook", () => {
  test("maps the REST topic and format to GraphQL enums and returns the mapped webhook", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, {
        data: { webhookSubscriptionCreate: createWebhookGqlExamplePayload.graphql.data },
      });

    const { result } = await invoke(createWebhook, inputs);

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      topic: "CARTS_CREATE",
      webhookSubscription: { callbackUrl: POST_URL, format: "JSON" },
    });
    expect(result.data).toEqual({
      webhook: {
        ...createWebhookGqlExamplePayload.restMap.data.webhook,
        api_version: "2023-04 (Unsupported)",
      },
    });
  });

  test("fails with the message of each user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          webhookSubscriptionCreate: {
            webhookSubscription: null,
            userErrors: [
              { field: ["callbackUrl"], message: "Address for this topic has already been taken" },
            ],
          },
        },
      });

    await expect(invoke(createWebhook, inputs)).rejects.toThrow(
      "Address for this topic has already been taken",
    );
  });
});
