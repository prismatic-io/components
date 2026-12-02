import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { deleteAllInstanceSubscriptionsExamplePayload } from "../../examplePayloads";
import { deleteAllInstanceSubscriptions } from "./deleteAllInstanceSubscriptions";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const SUBSCRIPTIONS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/subscriptions`;
const ACCESS_TOKEN = "test-access-token";

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const [customersSubscription, vendorsSubscription] =
  deleteAllInstanceSubscriptionsExamplePayload.data.subscriptionsRemoved;
const { etag: customersEtag, ...customersFields } = customersSubscription;
const listedCustomers = { ...customersFields, "@odata.etag": customersEtag };
const { etag: vendorsEtag, ...vendorsFields } = vendorsSubscription;
const listedVendors = { ...vendorsFields, "@odata.etag": vendorsEtag };
const OTHER_URL = "https://hooks.example.com/trigger/another-instance";
const listedOtherUrl = {
  ...listedCustomers,
  subscriptionId: "another-instance-subscription",
  notificationUrl: OTHER_URL,
};

const subscriptionPath = (id: string): string => `${SUBSCRIPTIONS_PATH}('${id}')`;

const instanceContext = {
  webhookUrls: {
    "Flow 1": customersSubscription.notificationUrl,
    "Flow 2": "https://hooks.example.com/trigger/flow-2",
  },
};

describe("deleteAllInstanceSubscriptions request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("deletes only the subscriptions on the instance's webhook URLs, each with its If-Match etag, and returns them", async () => {
    const list = nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, { value: [listedCustomers, listedOtherUrl, listedVendors] });
    const deleteCustomers = nock(HOST)
      .delete(subscriptionPath(customersSubscription.subscriptionId))
      .matchHeader("If-Match", customersEtag)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(204);
    const deleteVendors = nock(HOST)
      .delete(subscriptionPath(vendorsSubscription.subscriptionId))
      .matchHeader("If-Match", vendorsEtag)
      .reply(204);

    const { result } = await invoke(
      deleteAllInstanceSubscriptions,
      { connection },
      instanceContext,
    );

    expect(list.isDone()).toBe(true);
    expect(deleteCustomers.isDone()).toBe(true);
    expect(deleteVendors.isDone()).toBe(true);
    expect(result).toEqual(deleteAllInstanceSubscriptionsExamplePayload);
  });

  test("deletes nothing and returns an empty list when no subscription is on the instance's webhook URLs", async () => {
    const list = nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [listedOtherUrl] });

    const { result } = await invoke(
      deleteAllInstanceSubscriptions,
      { connection },
      instanceContext,
    );

    expect(list.isDone()).toBe(true);
    expect(result).toEqual({ data: { subscriptionsRemoved: [] } });
  });

  test("rejects when Business Central answers 412 to a delete", async () => {
    nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [listedCustomers] });
    const deleteCustomers = nock(HOST)
      .delete(subscriptionPath(customersSubscription.subscriptionId))
      .reply(412, { error: { code: "Request_EntityChanged", message: "The ETag does not match" } });

    await expect(
      invoke(deleteAllInstanceSubscriptions, { connection }, instanceContext),
    ).rejects.toThrow();
    expect(deleteCustomers.isDone()).toBe(true);
  });
});
