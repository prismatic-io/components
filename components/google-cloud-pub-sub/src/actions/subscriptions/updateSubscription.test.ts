import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { googleConnection } from "../../connections";
import { PUBSUB_BASE_URL } from "../../constants";
import { updateSubscriptionExamplePayload } from "../../examplePayloads";
import { updateSubscription } from "./updateSubscription";

const connectionInput = createConnection(
  googleConnection,
  { clientId: "client-id", clientSecret: "client-secret" },
  { access_token: "test-token" },
);

const emptyAdditionalFields = {
  pushConfig: undefined,
  bigqueryConfig: undefined,
  cloudStorageConfig: undefined,
  ackDeadlineSeconds: 0,
  retainAckedMessages: false,
  messageRetentionDuration: "",
  labels: undefined,
  enableMessageOrdering: false,
  expirationPolicy: undefined,
  filter: "",
  deadLetterPolicy: undefined,
  retryPolicy: undefined,
  detached: false,
  enableExactlyOnceDelivery: false,
};

const baseParams = {
  connectionInput,
  projectId: "p",
  subscription: "s",
  topic: "t",
  topicNameOrFullFormat: false,
  subscriptionNameOrFullFormat: false,
  updateMask: "cloudStorageConfig",
};

describe("updateSubscription", () => {
  afterEach(() => nock.cleanAll());

  test("sends subscription.cloudStorageConfig and updateMask in the PATCH body", async () => {
    const cloudStorageConfig = { bucket: "my-bucket", filenameSuffix: ".json" };
    let sentBody: unknown;
    const scope = nock(PUBSUB_BASE_URL)
      .patch("/v1/projects/p/subscriptions/s", (body) => {
        sentBody = body;
        return true;
      })
      .reply(200, updateSubscriptionExamplePayload.data);

    const { result } = await invoke(updateSubscription, {
      ...baseParams,
      additionalFields: { ...emptyAdditionalFields, cloudStorageConfig },
    });

    expect(scope.isDone()).toBe(true);
    expect(sentBody).toEqual({
      updateMask: "cloudStorageConfig",
      subscription: {
        topic: "projects/p/topics/t",
        name: "projects/p/subscriptions/s",
        cloudStorageConfig,
        retainAckedMessages: false,
        enableMessageOrdering: false,
        detached: false,
        enableExactlyOnceDelivery: false,
      },
    });
    expect(result).toEqual({ data: updateSubscriptionExamplePayload.data });
  });

  test("sends a full-format topic as given", async () => {
    let sentBody: unknown;
    nock(PUBSUB_BASE_URL)
      .patch("/v1/projects/other/subscriptions/s", (body) => {
        sentBody = body;
        return true;
      })
      .reply(200, updateSubscriptionExamplePayload.data);

    await invoke(updateSubscription, {
      ...baseParams,
      subscription: "projects/other/subscriptions/s",
      subscriptionNameOrFullFormat: true,
      topic: "projects/other/topics/t",
      topicNameOrFullFormat: true,
      additionalFields: emptyAdditionalFields,
    });

    expect(sentBody).toMatchObject({
      subscription: {
        topic: "projects/other/topics/t",
        name: "projects/other/subscriptions/s",
      },
    });
  });

  test("builds the topic path from projectId when the topic is a short name", async () => {
    let sentBody: unknown;
    nock(PUBSUB_BASE_URL)
      .patch("/v1/projects/p/subscriptions/s", (body) => {
        sentBody = body;
        return true;
      })
      .reply(200, updateSubscriptionExamplePayload.data);

    await invoke(updateSubscription, {
      ...baseParams,
      additionalFields: emptyAdditionalFields,
    });

    expect(sentBody).toMatchObject({
      subscription: { topic: "projects/p/topics/t", name: "projects/p/subscriptions/s" },
    });
  });

  test("sends explicit false booleans in the PATCH body", async () => {
    let sentBody: unknown;
    nock(PUBSUB_BASE_URL)
      .patch("/v1/projects/p/subscriptions/s", (body) => {
        sentBody = body;
        return true;
      })
      .reply(200, updateSubscriptionExamplePayload.data);

    await invoke(updateSubscription, {
      ...baseParams,
      updateMask: "retainAckedMessages,enableMessageOrdering,detached,enableExactlyOnceDelivery",
      additionalFields: emptyAdditionalFields,
    });

    expect(sentBody).toEqual({
      updateMask: "retainAckedMessages,enableMessageOrdering,detached,enableExactlyOnceDelivery",
      subscription: {
        topic: "projects/p/topics/t",
        name: "projects/p/subscriptions/s",
        retainAckedMessages: false,
        enableMessageOrdering: false,
        detached: false,
        enableExactlyOnceDelivery: false,
      },
    });
  });

  test("surfaces a 4xx error", async () => {
    nock(PUBSUB_BASE_URL)
      .patch("/v1/projects/p/subscriptions/s")
      .reply(404, { error: { code: 404, message: "Resource not found" } });

    await expect(
      invoke(updateSubscription, { ...baseParams, additionalFields: emptyAdditionalFields }),
    ).rejects.toThrow("Resource not found");
  });
});
