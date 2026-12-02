import { createClient } from "@prismatic-io/spectral/http";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { createEventSubscriptionExamplePayload } from "../examplePayloads";
import { deleteAllSubscriptionsFn, renewSubscriptionsFn } from "./webhooks";

const HOST = "https://api.businesscentral.dynamics.com";
const API_PATH = "/v2.0/test-tenant/Production/api/v2.0";

const { etag, ...subscriptionFields } = createEventSubscriptionExamplePayload.data;
const customers = { ...subscriptionFields, "@odata.etag": etag };
const vendors = {
  ...customers,
  subscriptionId: "vendors-subscription",
  resource: "api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/vendors",
};
const anotherFlow = {
  ...customers,
  subscriptionId: "another-flow-subscription",
  notificationUrl: "https://hooks.example.com/trigger/another-flow",
};
const quoted = { ...customers, subscriptionId: "O'Brien #1?" };
const QUOTED_PATH = `${API_PATH}/subscriptions('O''Brien%20%231%3F')`;
const WEBHOOK_URL = customers.notificationUrl;

const client = createClient({ baseUrl: `${HOST}${API_PATH}` });
const subscriptionPath = (id: string): string => `${API_PATH}/subscriptions('${id}')`;

describe("deleteAllSubscriptionsFn", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("deletes every subscription on the webhook URL, each with its ETag, and leaves other URLs alone", async () => {
    nock(HOST)
      .get(`${API_PATH}/subscriptions`)
      .reply(200, { value: [customers, vendors, anotherFlow] });
    const deleteCustomers = nock(HOST)
      .delete(subscriptionPath(customers.subscriptionId))
      .matchHeader("If-Match", etag)
      .reply(204);
    const deleteVendors = nock(HOST)
      .delete(subscriptionPath(vendors.subscriptionId))
      .matchHeader("If-Match", etag)
      .reply(204);

    const removed = await deleteAllSubscriptionsFn(client, new Set([WEBHOOK_URL]));

    expect(deleteCustomers.isDone()).toBe(true);
    expect(deleteVendors.isDone()).toBe(true);
    expect(removed.map(({ subscriptionId }) => subscriptionId)).toEqual([
      customers.subscriptionId,
      vendors.subscriptionId,
    ]);
  });

  test("escapes a quote and encodes reserved characters in the subscription ID", async () => {
    nock(HOST)
      .get(`${API_PATH}/subscriptions`)
      .reply(200, { value: [quoted] });
    const deleteQuoted = nock(HOST).delete(QUOTED_PATH).reply(204);

    await deleteAllSubscriptionsFn(client, new Set([WEBHOOK_URL]));

    expect(deleteQuoted.isDone()).toBe(true);
  });
});

describe("renewSubscriptionsFn", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("escapes a quote and encodes reserved characters in the subscription ID", async () => {
    nock(HOST)
      .get(`${API_PATH}/subscriptions`)
      .reply(200, { value: [quoted] });
    const renewQuoted = nock(HOST).patch(QUOTED_PATH).matchHeader("If-Match", etag).reply(200);

    const renewed = await renewSubscriptionsFn(client, WEBHOOK_URL, `/${quoted.resource}`);

    expect(renewQuoted.isDone()).toBe(true);
    expect(renewed.map(({ subscriptionId }) => subscriptionId)).toEqual([quoted.subscriptionId]);
  });

  test("renews nothing when the webhook URL only has a subscription for another resource", async () => {
    nock(HOST)
      .get(`${API_PATH}/subscriptions`)
      .reply(200, { value: [vendors] });

    const renewed = await renewSubscriptionsFn(client, WEBHOOK_URL, customers.resource);

    expect(renewed).toEqual([]);
  });
});
