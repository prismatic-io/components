import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { deleteWebhookExamplePayload, deleteWebhookGqlExamplePayload } from "../../examplePayloads";
import { deleteWebhook } from "./deleteWebhook";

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

describe("Delete Webhook", () => {
  test("turns the numeric ID into a webhook subscription GID and returns an empty object", async () => {
    const sent: { variables?: Record<string, unknown> } = {};
    const scope = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => {
        sent.variables = body.variables;
        return true;
      })
      .reply(200, {
        data: { webhookSubscriptionDelete: deleteWebhookGqlExamplePayload.graphql.data },
      });

    const { result } = await invoke(deleteWebhook, { shopifyConnection, webhookId: 525699895 });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: "gid://shopify/WebhookSubscription/525699895" });
    expect(result).toEqual(deleteWebhookExamplePayload);
  });

  test("fails with the message of each user error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          webhookSubscriptionDelete: {
            deletedWebhookSubscriptionId: null,
            userErrors: [{ field: ["id"], message: "Webhook subscription does not exist" }],
          },
        },
      });

    await expect(
      invoke(deleteWebhook, { shopifyConnection, webhookId: 525699895 }),
    ).rejects.toThrow("Webhook subscription does not exist");
  });
});
