import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createEventSubscriptionExamplePayload } from "../../examplePayloads";
import { updateEventSubscription } from "./updateEventSubscription";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const SUBSCRIPTIONS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/subscriptions`;
const ACCESS_TOKEN = "test-access-token";

const { etag: ETAG, ...subscriptionFields } = createEventSubscriptionExamplePayload.data;
const patchedSubscription = { ...subscriptionFields, "@odata.etag": ETAG };
const SUBSCRIPTION_ID = patchedSubscription.subscriptionId;
const SUBSCRIPTION_PATH = `${SUBSCRIPTIONS_PATH}('${SUBSCRIPTION_ID}')`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

describe("updateEventSubscription", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches the notification URL and resource with the ETag and returns the response as received", async () => {
    const scope = nock(HOST)
      .patch(SUBSCRIPTION_PATH, {
        notificationUrl: patchedSubscription.notificationUrl,
        resource: patchedSubscription.resource,
      })
      .matchHeader("If-Match", ETAG)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, patchedSubscription);

    const { result } = await invoke(updateEventSubscription, {
      connection,
      subscriptionId: SUBSCRIPTION_ID,
      etag: ETAG,
      notificationUrl: patchedSubscription.notificationUrl,
      resource: patchedSubscription.resource,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: patchedSubscription });
  });

  test("sends an empty body when neither the notification URL nor the resource is given", async () => {
    const scope = nock(HOST)
      .patch(SUBSCRIPTION_PATH, {})
      .matchHeader("If-Match", ETAG)
      .reply(200, patchedSubscription);

    const { result } = await invoke(updateEventSubscription, {
      connection,
      subscriptionId: SUBSCRIPTION_ID,
      etag: ETAG,
      notificationUrl: undefined,
      resource: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: patchedSubscription });
  });

  test("escapes a quote and encodes reserved characters in the subscription ID", async () => {
    const scope = nock(HOST)
      .patch(`${SUBSCRIPTIONS_PATH}('O''Brien%20%231%3F')`)
      .reply(200, patchedSubscription);

    await invoke(updateEventSubscription, {
      connection,
      subscriptionId: "O'Brien #1?",
      etag: ETAG,
      notificationUrl: patchedSubscription.notificationUrl,
      resource: patchedSubscription.resource,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("rejects when Business Central answers with an error", async () => {
    nock(HOST)
      .patch(SUBSCRIPTION_PATH)
      .reply(412, { error: { code: "BadRequest_PreconditionFailed" } });

    await expect(
      invoke(updateEventSubscription, {
        connection,
        subscriptionId: SUBSCRIPTION_ID,
        etag: ETAG,
        notificationUrl: patchedSubscription.notificationUrl,
        resource: patchedSubscription.resource,
      }),
    ).rejects.toThrow();
  });
});
