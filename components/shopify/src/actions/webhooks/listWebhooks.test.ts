import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { MAX_LIMIT } from "../../constants";
import { listWebhooksGqlExamplePayload } from "../../examplePayloads";
import { listWebhooks } from "./listWebhooks";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const INSTANCE_URL = "https://hooks.example.com/trigger/instance-flow";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const [subscription] = listWebhooksGqlExamplePayload.graphql.data.webhookSubscriptions;
const ownSubscription = {
  ...subscription,
  id: "gid://shopify/WebhookSubscription/1",
  endpoint: { callbackUrl: INSTANCE_URL },
};
const foreignSubscription = {
  ...subscription,
  id: "gid://shopify/WebhookSubscription/2",
  endpoint: { callbackUrl: "https://other.example.com/hook" },
};

const context = { webhookUrls: { "Flow 1": INSTANCE_URL } };

const page = (nodes: unknown[], hasNextPage: boolean, endCursor: string | null) => ({
  data: { webhookSubscriptions: { nodes, pageInfo: { hasNextPage, endCursor } } },
});

const capturePages = (replies: ReturnType<typeof page>[]) => {
  const sent: Record<string, unknown>[] = [];
  let scope = nock(BASE);
  for (const reply of replies) {
    scope = scope
      .post(PATH, (body: { variables: Record<string, unknown> }) => {
        sent.push(body.variables);
        return true;
      })
      .reply(200, reply);
  }
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("List Webhooks", () => {
  test("reads every page and keeps only the webhooks that point at this instance", async () => {
    const { sent, scope } = capturePages([
      page([ownSubscription], true, "c1"),
      page([foreignSubscription], false, null),
    ]);

    const { result } = await invoke(
      listWebhooks,
      { shopifyConnection, showOnlyInstanceWebhooks: true },
      context,
    );

    expect(scope.isDone()).toBe(true);
    expect(sent).toEqual([{ first: MAX_LIMIT }, { first: MAX_LIMIT, cursor: "c1" }]);
    expect(result.data).toEqual([
      {
        ...listWebhooksGqlExamplePayload.restMap.data[0],
        id: 1,
        address: INSTANCE_URL,
        api_version: "2023-04 (Unsupported)",
      },
    ]);
  });

  test("returns every webhook when Show Only Instance Webhooks is off", async () => {
    const { scope } = capturePages([page([ownSubscription, foreignSubscription], false, null)]);

    const { result } = await invoke(
      listWebhooks,
      { shopifyConnection, showOnlyInstanceWebhooks: false },
      context,
    );

    expect(scope.isDone()).toBe(true);
    expect(result.data.map((webhook: { id: number }) => webhook.id)).toEqual([1, 2]);
  });

  test("fails on an HTTP error", async () => {
    nock(BASE).post(PATH).reply(500, "Internal Server Error");

    await expect(
      invoke(listWebhooks, { shopifyConnection, showOnlyInstanceWebhooks: true }, context),
    ).rejects.toThrow();
  });
});
