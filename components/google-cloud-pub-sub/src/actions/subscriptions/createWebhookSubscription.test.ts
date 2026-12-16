import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { googleConnection } from "../../connections";
import { PUBSUB_BASE_URL } from "../../constants";
import { createWebhookSubscriptionExamplePayload } from "../../examplePayloads";
import { createWebhookSubscription } from "./createWebhookSubscription";

const PATH = "/v1/projects/p/subscriptions/s";
const WEBHOOK_URL = "https://hooks.example.com/webhook/abc123";

const connectionInput = createConnection(
  googleConnection,
  { clientId: "client-id", clientSecret: "client-secret" },
  { access_token: "test-token" },
);

const params = {
  connectionInput,
  projectId: "p",
  subscription: "s",
  topic: "t",
  topicNameOrFullFormat: false,
  webhookUrl: WEBHOOK_URL,
};

const { alreadyExisted: _alreadyExisted, ...subscription } =
  createWebhookSubscriptionExamplePayload.data;

describe("createWebhookSubscription", () => {
  afterEach(() => nock.cleanAll());

  test("creates the push subscription and reports alreadyExisted false", async () => {
    let sentBody: unknown;
    const scope = nock(PUBSUB_BASE_URL)
      .put(PATH, (body) => {
        sentBody = body;
        return true;
      })
      .reply(200, subscription);

    const { result } = await invoke(createWebhookSubscription, params);

    expect(scope.isDone()).toBe(true);
    expect(sentBody).toEqual({
      topic: "projects/p/topics/t",
      pushConfig: { pushEndpoint: WEBHOOK_URL },
    });
    expect(result).toEqual({ data: { ...subscription, alreadyExisted: false } });
  });

  test("fetches the existing subscription on 409 and reports alreadyExisted true", async () => {
    const scope = nock(PUBSUB_BASE_URL)
      .put(PATH)
      .reply(409, { error: { code: 409, message: "Resource already exists in the project" } })
      .get(PATH)
      .reply(200, subscription);

    const { result } = await invoke(createWebhookSubscription, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: { ...subscription, alreadyExisted: true } });
  });

  test("rethrows a non-409 error", async () => {
    nock(PUBSUB_BASE_URL)
      .put(PATH)
      .reply(403, { error: { code: 403, message: "Permission denied" } });

    await expect(invoke(createWebhookSubscription, params)).rejects.toThrow("Permission denied");
  });
});
