import * as crypto from "node:crypto";
import type { TriggerPayload, TriggerResult } from "@prismatic-io/spectral";
import {
  createConnection,
  defaultTriggerPayload,
  invokeTrigger,
} from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../connections";
import { eventTopicWebhookGqlExamplePayload } from "../examplePayloads";
import { eventTopicWebhookGql } from "./eventTopicWebhookGql";

const SECRET = "shpss_test_secret";
const params = {
  shopifyConnection: createConnection(adminApiAccessToken, {
    host: "test-store.myshopify.com",
    adminApiAccessToken: "shpat_test",
  }),
  secret_key: SECRET,
  webhookTopics: ["CUSTOMERS_CREATE"],
};
const RAW_BODY = JSON.stringify(eventTopicWebhookGqlExamplePayload.payload.body.data);

const responseOf = (result: unknown) => (result as TriggerResult<false, TriggerPayload>).response;

const sign = (body: string, secret: string) =>
  crypto.createHmac("sha256", secret).update(body, "utf8").digest("base64");

const delivery = (hmac: string): TriggerPayload => ({
  ...defaultTriggerPayload(),
  headers: {
    "X-Shopify-Hmac-SHA256": hmac,
    "X-Shopify-Topic": "customers/create",
  },
  rawBody: { data: Buffer.from(RAW_BODY, "utf8") },
  body: { data: eventTopicWebhookGqlExamplePayload.payload.body.data },
});

describe("eventTopicWebhookGql trigger perform (webhookPerformFn)", () => {
  test("a valid HMAC parses the raw body and echoes the signature header", async () => {
    const hmac = sign(RAW_BODY, SECRET);
    const payload = delivery(hmac);

    const { result } = await invokeTrigger(eventTopicWebhookGql, {}, payload, params);

    expect(result?.payload).toEqual(payload);
    expect(responseOf(result)?.statusCode).toBe(200);
    expect(responseOf(result)?.body).toEqual(eventTopicWebhookGqlExamplePayload.payload.body.data);
    expect(responseOf(result)?.headers).toEqual({
      "x-shopify-hmac-sha256": hmac,
      "x-shopify-topic": "customers/create",
      "X-Shopify-Hmac-SHA256": hmac,
    });
  });

  test("a tampered HMAC throws Signature verification failed", async () => {
    const payload = delivery(sign(`${RAW_BODY} `, SECRET));

    await expect(invokeTrigger(eventTopicWebhookGql, {}, payload, params)).rejects.toThrow(
      "Signature verification failed",
    );
  });

  test("a simulated test execution returns early without verifying the signature", async () => {
    const payload = delivery("not-a-valid-signature");

    const { result } = await invokeTrigger(
      eventTopicWebhookGql,
      { isSimulatedTestExecution: true },
      payload,
      params,
    );

    expect(responseOf(result)?.statusCode).toBe(200);
    expect(responseOf(result)?.body).toEqual(eventTopicWebhookGqlExamplePayload.payload.body.data);
  });
});

describe("eventTopicWebhookGql lifecycle create", () => {
  type LifecycleContext = Parameters<
    NonNullable<typeof eventTopicWebhookGql.webhookLifecycleHandlers>["create"]
  >[0];
  const BASE = "https://test-store.myshopify.com";
  const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
  const WEBHOOK_URL = "https://hooks.example.com/trigger/abc";
  const flow = { id: "flow-1", name: "Shopify Flow" };
  const context = {
    flow,
    webhookUrls: { [flow.name]: WEBHOOK_URL },
    debug: { enabled: false },
    logger: { info: vi.fn(), debug: vi.fn(), warn: vi.fn(), error: vi.fn() },
  } as unknown as LifecycleContext;
  const handlers = eventTopicWebhookGql.webhookLifecycleHandlers as NonNullable<
    typeof eventTopicWebhookGql.webhookLifecycleHandlers
  >;
  const subscription = (id: string, topic: string) => ({
    id: `gid://shopify/WebhookSubscription/${id}`,
    endpoint: { callbackUrl: WEBHOOK_URL },
    topic,
  });

  type GqlBody = { query: string; variables: Record<string, unknown> };
  const sent: GqlBody[] = [];

  beforeEach(() => {
    sent.length = 0;
    nock.cleanAll();
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.enableNetConnect();
  });

  const mockShopify = (existing: ReturnType<typeof subscription>[]) =>
    nock(BASE)
      .post(PATH)
      .times(10)
      .reply(200, (_uri, body) => {
        const request = body as GqlBody;
        sent.push(request);
        if (request.query.includes("webhookSubscriptions(")) {
          return {
            data: {
              webhookSubscriptions: {
                nodes: existing,
                pageInfo: { hasNextPage: false, endCursor: null },
              },
            },
          };
        }
        if (request.query.includes("webhookSubscriptionDelete")) {
          return {
            data: {
              webhookSubscriptionDelete: {
                userErrors: [],
                deletedWebhookSubscriptionId: request.variables.id,
              },
            },
          };
        }
        return {
          data: {
            webhookSubscriptionCreate: {
              userErrors: [],
              webhookSubscription: subscription("99", String(request.variables.topic)),
            },
          },
        };
      });

  const mutations = (name: string) => sent.filter((request) => request.query.includes(name));

  test("subscribes every selected topic when none is subscribed yet", async () => {
    mockShopify([]);

    await handlers.create(context, {
      ...params,
      webhookTopics: ["CUSTOMERS_CREATE", "ORDERS_CREATE"],
    } as never);

    expect(sent[0].variables.callbackUrl).toBe(WEBHOOK_URL);
    expect(mutations("webhookSubscriptionCreate").map((r) => r.variables.topic)).toEqual([
      "CUSTOMERS_CREATE",
      "ORDERS_CREATE",
    ]);
    expect(mutations("webhookSubscriptionDelete")).toEqual([]);
  });

  test("on a redeploy, subscribes only the missing topics and removes the deselected ones", async () => {
    mockShopify([subscription("1", "CUSTOMERS_CREATE"), subscription("2", "PRODUCTS_UPDATE")]);

    await handlers.create(context, {
      ...params,
      webhookTopics: ["CUSTOMERS_CREATE", "ORDERS_CREATE"],
    } as never);

    expect(mutations("webhookSubscriptionCreate").map((r) => r.variables.topic)).toEqual([
      "ORDERS_CREATE",
    ]);
    expect(mutations("webhookSubscriptionDelete").map((r) => r.variables.id)).toEqual([
      "gid://shopify/WebhookSubscription/2",
    ]);
  });

  test("fails before calling Shopify when no topic is selected", async () => {
    const scope = mockShopify([]);

    await expect(
      handlers.create(context, { ...params, webhookTopics: [] } as never),
    ).rejects.toThrow("Webhook Topic must list at least one topic to subscribe to.");
    expect(sent).toEqual([]);
    scope.persist(false);
  });
});
