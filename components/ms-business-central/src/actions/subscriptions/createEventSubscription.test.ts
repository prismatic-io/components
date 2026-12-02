import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import {
  createEventSubscriptionExamplePayload,
  listSubscriptionsExamplePayload,
} from "../../examplePayloads";
import { createEventSubscription } from "./createEventSubscription";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const SUBSCRIPTIONS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/subscriptions`;
const ACCESS_TOKEN = "test-access-token";

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createEventSubscriptionExamplePayload.data;
const { etag, ...createdFields } = fixture;
const createdResponse = { ...createdFields, "@odata.etag": etag };

const [customersSubscription, vendorsSubscription] = listSubscriptionsExamplePayload.data.value;
const { etag: customersEtag, ...customersFields } = customersSubscription;
const listedCustomers = { ...customersFields, "@odata.etag": customersEtag };
const { etag: vendorsEtag, ...vendorsFields } = vendorsSubscription;
const listedVendors = { ...vendorsFields, "@odata.etag": vendorsEtag };
const listedOtherUrl = {
  ...listedCustomers,
  subscriptionId: "another-flow-subscription",
  notificationUrl: "https://hooks.example.com/trigger/another-flow",
};

const NOTIFICATION_URL = fixture.notificationUrl;
const RESOURCE = fixture.resource;

const params = {
  connection,
  notificationUrl: NOTIFICATION_URL,
  resource: RESOURCE,
  allowDuplicates: false,
};

describe("createEventSubscription request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("returns the existing subscription with etag and creates nothing when Allow Duplicates is off and one exists on the URL", async () => {
    const list = nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, { value: [listedOtherUrl, listedCustomers] });

    const { result, loggerMock } = await invoke(createEventSubscription, params);

    expect(list.isDone()).toBe(true);
    expect(result).toEqual({ data: customersSubscription });
    expect(loggerMock.info).toHaveBeenCalledTimes(1);
  });

  test("returns a subscription for a different resource on the same URL instead of creating one (current behavior)", async () => {
    const list = nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [listedVendors] });

    const { result } = await invoke(createEventSubscription, params);

    expect(list.isDone()).toBe(true);
    expect(result).toEqual({ data: vendorsSubscription });
  });

  test("lists, then posts the resource and URL and returns etag in place of @odata.etag when Allow Duplicates is off and none exists", async () => {
    const list = nock(HOST)
      .get(SUBSCRIPTIONS_PATH)
      .reply(200, { value: [listedOtherUrl] });
    const create = nock(HOST)
      .post(SUBSCRIPTIONS_PATH, { resource: RESOURCE, notificationUrl: NOTIFICATION_URL })
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(201, createdResponse);

    const { result } = await invoke(createEventSubscription, params);

    expect(list.isDone()).toBe(true);
    expect(create.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
    expect(result.data).not.toHaveProperty("@odata.etag");
  });

  test("posts without listing first when Allow Duplicates is on", async () => {
    const create = nock(HOST)
      .post(SUBSCRIPTIONS_PATH, { resource: RESOURCE, notificationUrl: NOTIFICATION_URL })
      .reply(201, createdResponse);

    const { result } = await invoke(createEventSubscription, {
      ...params,
      allowDuplicates: true,
    });

    expect(create.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400 to the create", async () => {
    const create = nock(HOST)
      .post(SUBSCRIPTIONS_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid resource" } });

    await expect(
      invoke(createEventSubscription, { ...params, allowDuplicates: true }),
    ).rejects.toThrow();
    expect(create.isDone()).toBe(true);
  });
});
