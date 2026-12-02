import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import {
  createEventSubscriptionExamplePayload,
  deleteSubscriptionExamplePayload,
} from "../../examplePayloads";
import { deleteSubscription } from "./deleteSubscription";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const SUBSCRIPTIONS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/subscriptions`;
const ACCESS_TOKEN = "test-access-token";
const { subscriptionId: SUBSCRIPTION_ID, etag: ETAG } = createEventSubscriptionExamplePayload.data;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

describe("deleteSubscription", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("deletes the subscription with its ETag and returns the standard delete record", async () => {
    const scope = nock(HOST)
      .delete(`${SUBSCRIPTIONS_PATH}('${SUBSCRIPTION_ID}')`)
      .matchHeader("If-Match", ETAG)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(204);

    const { result } = await invoke(deleteSubscription, {
      connection,
      subscriptionId: SUBSCRIPTION_ID,
      etag: ETAG,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({
      data: {
        success: true,
        id: SUBSCRIPTION_ID,
        message: "Subscription deleted successfully",
      },
    });
  });

  test("escapes a quote and encodes reserved characters in the subscription ID", async () => {
    const scope = nock(HOST).delete(`${SUBSCRIPTIONS_PATH}('O''Brien%20%231%3F')`).reply(204);

    const { result } = await invoke(deleteSubscription, {
      connection,
      subscriptionId: "O'Brien #1?",
      etag: ETAG,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({
      data: { success: true, id: "O'Brien #1?", message: "Subscription deleted successfully" },
    });
  });

  test("the example payload is the same delete record", () => {
    expect(deleteSubscriptionExamplePayload.data).toEqual({
      success: true,
      id: expect.any(String),
      message: "Subscription deleted successfully",
    });
  });

  test("rejects when Business Central answers with an error", async () => {
    nock(HOST)
      .delete(`${SUBSCRIPTIONS_PATH}('${SUBSCRIPTION_ID}')`)
      .reply(412, { error: { code: "BadRequest_PreconditionFailed" } });

    await expect(
      invoke(deleteSubscription, { connection, subscriptionId: SUBSCRIPTION_ID, etag: ETAG }),
    ).rejects.toThrow();
  });
});
