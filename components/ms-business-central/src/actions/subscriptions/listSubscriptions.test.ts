import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { listSubscriptionsExamplePayload } from "../../examplePayloads";
import { listSubscriptions } from "./listSubscriptions";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const SUBSCRIPTIONS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/subscriptions`;
const ACCESS_TOKEN = "test-access-token";

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = listSubscriptionsExamplePayload.data;
const [customersSubscription, vendorsSubscription] = fixture.value;
const { etag: customersEtag, ...customersFields } = customersSubscription;
const listedCustomers = { ...customersFields, "@odata.etag": customersEtag };
const { etag: vendorsEtag, ...vendorsFields } = vendorsSubscription;
const listedVendors = { ...vendorsFields, "@odata.etag": vendorsEtag };
const otherUrlSubscription = {
  ...customersSubscription,
  subscriptionId: "another-flow-subscription",
  notificationUrl: "https://hooks.example.com/trigger/another-flow",
};
const { etag: otherUrlEtag, ...otherUrlFields } = otherUrlSubscription;
const listedOtherUrl = { ...otherUrlFields, "@odata.etag": otherUrlEtag };

const listResponse = {
  "@odata.context": fixture["@odata.context"],
  value: [listedCustomers, listedVendors, listedOtherUrl],
};

const instanceContext = { webhookUrls: { "Flow 1": customersSubscription.notificationUrl } };

describe("listSubscriptions request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("returns only this instance's subscriptions, each with etag, when Show Instance Webhooks is on", async () => {
    const scope = nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, listResponse);

    const { result } = await invoke(
      listSubscriptions,
      { connection, showInstanceWebhooks: true },
      instanceContext,
    );

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("returns every subscription, each with etag and no @odata.etag, when Show Instance Webhooks is off", async () => {
    const scope = nock(HOST).get(SUBSCRIPTIONS_PATH).reply(200, listResponse);

    const { result } = await invoke(
      listSubscriptions,
      { connection, showInstanceWebhooks: false },
      instanceContext,
    );

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({
      data: {
        "@odata.context": fixture["@odata.context"],
        value: [customersSubscription, vendorsSubscription, otherUrlSubscription],
      },
    });
    result.data.value.forEach((subscription) => {
      expect(subscription).not.toHaveProperty("@odata.etag");
    });
  });

  test("returns every subscription when Show Instance Webhooks is on but the instance has no webhook URLs (current behavior)", async () => {
    const scope = nock(HOST).get(SUBSCRIPTIONS_PATH).reply(200, listResponse);

    const { result } = await invoke(
      listSubscriptions,
      { connection, showInstanceWebhooks: true },
      { webhookUrls: {} },
    );

    expect(scope.isDone()).toBe(true);
    expect(result.data.value).toEqual([
      customersSubscription,
      vendorsSubscription,
      otherUrlSubscription,
    ]);
  });

  test("rejects when Business Central answers 401", async () => {
    const scope = nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(401, { error: { code: "Unauthorized", message: "The credentials are invalid" } });

    await expect(
      invoke(listSubscriptions, { connection, showInstanceWebhooks: false }, instanceContext),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
