import {
  createConnection,
  defaultTriggerPayload,
  invokeTrigger,
  loggerMock,
} from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { createEventSubscriptionExamplePayload } from "../examplePayloads";
import { webhook } from "./webhook";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const SUBSCRIPTIONS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/subscriptions`;
const ACCESS_TOKEN = "test-access-token";

const { etag, ...subscriptionFields } = createEventSubscriptionExamplePayload.data;
const listedSubscription = { ...subscriptionFields, "@odata.etag": etag };
const WEBHOOK_URL = listedSubscription.notificationUrl;
const RESOURCE = `/${listedSubscription.resource}`;
const SUBSCRIPTION_PATH = `${SUBSCRIPTIONS_PATH}('${listedSubscription.subscriptionId}')`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const context = { webhookUrls: { "Flow 1": WEBHOOK_URL } };
const params = { connection, resource: RESOURCE };
const scheduledPayload = () => ({
  ...defaultTriggerPayload(),
  headers: { "prismatic-invoke-type": "Scheduled" },
});

describe("webhook trigger declaration", () => {
  test("accepts a schedule and offers a Scheduled Renewal branch", () => {
    expect(webhook.scheduleSupport).toBe("valid");
    expect(webhook.staticBranchNames).toEqual([
      "Notification",
      "URL Validation",
      "Scheduled Renewal",
    ]);
  });
});

describe("webhook trigger perform", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("echoes the validation token as a text/plain 200 on the URL Validation branch", async () => {
    const payload = {
      ...defaultTriggerPayload(),
      queryParameters: { validationToken: "validation-token-value" },
    };

    const { result } = await invokeTrigger(webhook, context, payload, params);

    expect(result).toMatchObject({
      branch: "URL Validation",
      response: {
        statusCode: 200,
        contentType: "text/plain",
        body: "validation-token-value",
      },
    });
  });

  test("answers the validation handshake even when the request carries the scheduled header", async () => {
    const payload = {
      ...scheduledPayload(),
      queryParameters: { validationToken: "validation-token-value" },
    };

    const { result } = await invokeTrigger(webhook, context, payload, params);

    expect(result).toMatchObject({ branch: "URL Validation" });
  });

  test("returns a change notification on the Notification branch without calling Business Central", async () => {
    const { result } = await invokeTrigger(webhook, context, defaultTriggerPayload(), params);

    expect(result).toMatchObject({
      branch: "Notification",
      response: { statusCode: 200, contentType: "text/plain", body: "" },
    });
  });

  test("renews the subscription on this flow's webhook URL with its ETag on a scheduled run", async () => {
    const list = nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, { value: [listedSubscription] });
    const renew = nock(HOST)
      .patch(SUBSCRIPTION_PATH, {
        notificationUrl: WEBHOOK_URL,
        resource: listedSubscription.resource,
      })
      .matchHeader("If-Match", etag)
      .reply(200, listedSubscription);

    const { result } = await invokeTrigger(webhook, context, scheduledPayload(), params);

    expect(list.isDone()).toBe(true);
    expect(renew.isDone()).toBe(true);
    expect(result).toMatchObject({ branch: "Scheduled Renewal" });
  });

  test("leaves subscriptions for another webhook URL or another resource alone on a scheduled run", async () => {
    const otherUrl = {
      ...listedSubscription,
      subscriptionId: "other-url-subscription",
      notificationUrl: "https://hooks.example.com/trigger/another-flow",
    };
    const otherResource = {
      ...listedSubscription,
      subscriptionId: "other-resource-subscription",
      resource: "api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/vendors",
    };
    nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [otherUrl, otherResource, listedSubscription] });
    const renew = nock(HOST).patch(SUBSCRIPTION_PATH).reply(200, listedSubscription);

    const { result } = await invokeTrigger(webhook, context, scheduledPayload(), params);

    expect(renew.isDone()).toBe(true);
    expect(nock.pendingMocks()).toEqual([]);
    expect(result).toMatchObject({ branch: "Scheduled Renewal" });
  });

  test("creates its own subscription when the webhook URL only has one for another resource on a scheduled run", async () => {
    const otherResource = {
      ...listedSubscription,
      subscriptionId: "other-resource-subscription",
      resource: "api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/vendors",
    };
    nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [otherResource] });
    const create = nock(HOST)
      .post(SUBSCRIPTIONS_PATH, { resource: RESOURCE, notificationUrl: WEBHOOK_URL })
      .reply(201, listedSubscription);

    const { result } = await invokeTrigger(webhook, context, scheduledPayload(), params);

    expect(create.isDone()).toBe(true);
    expect(result).toMatchObject({ branch: "Scheduled Renewal" });
  });

  test("creates a subscription when none is left on the webhook URL on a scheduled run", async () => {
    nock(HOST).get(SUBSCRIPTIONS_PATH).reply(200, { value: [] });
    const create = nock(HOST)
      .post(SUBSCRIPTIONS_PATH, { resource: RESOURCE, notificationUrl: WEBHOOK_URL })
      .reply(201, listedSubscription);

    const { result } = await invokeTrigger(webhook, context, scheduledPayload(), params);

    expect(create.isDone()).toBe(true);
    expect(result).toMatchObject({ branch: "Scheduled Renewal" });
  });

  test("fails the scheduled run when Business Central rejects the renewal", async () => {
    nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [listedSubscription] });
    nock(HOST)
      .patch(SUBSCRIPTION_PATH)
      .reply(412, { error: { code: "BadRequest_PreconditionFailed" } });

    await expect(invokeTrigger(webhook, context, scheduledPayload(), params)).rejects.toThrow();
  });
});

describe("webhook trigger lifecycle", () => {
  const handlers = webhook.webhookLifecycleHandlers as NonNullable<
    typeof webhook.webhookLifecycleHandlers
  >;
  const lifecycleContext = {
    webhookUrls: { "Flow 1": WEBHOOK_URL },
    flow: { name: "Flow 1" },
    logger: loggerMock(),
  };
  const createdSubscription = { ...listedSubscription, subscriptionId: "new-subscription" };
  const otherUrl = {
    ...listedSubscription,
    subscriptionId: "other-url-subscription",
    notificationUrl: "https://hooks.example.com/trigger/another-flow",
  };
  const otherResource = {
    ...listedSubscription,
    subscriptionId: "other-resource-subscription",
    resource: "api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/vendors",
  };
  const OTHER_RESOURCE_PATH = `${SUBSCRIPTIONS_PATH}('${otherResource.subscriptionId}')`;

  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("creates the subscription on a first deploy and deletes nothing", async () => {
    nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [otherUrl] });
    const create = nock(HOST)
      .post(SUBSCRIPTIONS_PATH, { resource: RESOURCE, notificationUrl: WEBHOOK_URL })
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(201, createdSubscription);

    await handlers.create(lifecycleContext as never, params as never);

    expect(create.isDone()).toBe(true);
    expect(nock.pendingMocks()).toEqual([]);
  });

  test("deletes the subscription of an earlier deploy before it creates the new one on a redeploy", async () => {
    const calls: string[] = [];
    nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [listedSubscription] });
    nock(HOST)
      .delete(SUBSCRIPTION_PATH)
      .matchHeader("If-Match", etag)
      .reply(() => {
        calls.push("delete");
        return [204];
      });
    nock(HOST)
      .post(SUBSCRIPTIONS_PATH, { resource: RESOURCE, notificationUrl: WEBHOOK_URL })
      .reply(() => {
        calls.push("create");
        return [201, createdSubscription];
      });

    await handlers.create(lifecycleContext as never, params as never);

    expect(calls).toEqual(["delete", "create"]);
  });

  test("replaces every subscription on this flow's webhook URL on a redeploy and leaves other URLs alone", async () => {
    nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [listedSubscription, otherResource, otherUrl] });
    const create = nock(HOST).post(SUBSCRIPTIONS_PATH).reply(201, createdSubscription);
    const removeListed = nock(HOST).delete(SUBSCRIPTION_PATH).reply(204);
    const removeOtherResource = nock(HOST).delete(OTHER_RESOURCE_PATH).reply(204);

    await handlers.create(lifecycleContext as never, params as never);

    expect(create.isDone()).toBe(true);
    expect(removeListed.isDone()).toBe(true);
    expect(removeOtherResource.isDone()).toBe(true);
  });

  test("fails the redeploy when Business Central rejects the create", async () => {
    nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [listedSubscription] });
    nock(HOST).delete(SUBSCRIPTION_PATH).reply(204);
    nock(HOST)
      .post(SUBSCRIPTIONS_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Validation failed" } });

    await expect(handlers.create(lifecycleContext as never, params as never)).rejects.toThrow();
  });

  test("does not create a subscription when the earlier one cannot be deleted on a redeploy", async () => {
    nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [listedSubscription] });
    nock(HOST)
      .delete(SUBSCRIPTION_PATH)
      .reply(409, { error: { code: "Request_EntityChanged" } });
    const create = nock(HOST).post(SUBSCRIPTIONS_PATH).reply(201, createdSubscription);

    await expect(handlers.create(lifecycleContext as never, params as never)).rejects.toThrow();

    expect(create.isDone()).toBe(false);
  });

  test("deletes every subscription on this flow's webhook URL when the instance is removed, whatever form its resource takes", async () => {
    const fullyQualified = {
      ...listedSubscription,
      resource: `${HOST}${ENVIRONMENT_PATH}/${listedSubscription.resource}`,
    };
    nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [fullyQualified, otherResource, otherUrl] });
    const removeListed = nock(HOST)
      .delete(SUBSCRIPTION_PATH)
      .matchHeader("If-Match", etag)
      .reply(204);
    const removeOtherResource = nock(HOST).delete(OTHER_RESOURCE_PATH).reply(204);

    await handlers.delete(lifecycleContext as never, params as never);

    expect(removeListed.isDone()).toBe(true);
    expect(removeOtherResource.isDone()).toBe(true);
  });
});
