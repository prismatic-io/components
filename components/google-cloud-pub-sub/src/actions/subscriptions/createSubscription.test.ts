import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { googleConnection } from "../../connections";
import { PUBSUB_BASE_URL } from "../../constants";
import { createSubscriptionExamplePayload } from "../../examplePayloads";
import { createSubscription } from "./createSubscription";

const PATH = "/v1/projects/p/subscriptions/s";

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
};

describe("createSubscription", () => {
  afterEach(() => nock.cleanAll());

  test("sends cloudStorageConfig when provided and returns the created subscription", async () => {
    const cloudStorageConfig = { bucket: "my-bucket", filenamePrefix: "pubsub/" };
    let sentBody: unknown;
    const scope = nock(PUBSUB_BASE_URL)
      .put(PATH, (body) => {
        sentBody = body;
        return true;
      })
      .reply(200, createSubscriptionExamplePayload.data);

    const { result } = await invoke(createSubscription, {
      ...baseParams,
      additionalFields: { ...emptyAdditionalFields, cloudStorageConfig },
    });

    expect(scope.isDone()).toBe(true);
    expect(sentBody).toEqual({ topic: "projects/p/topics/t", cloudStorageConfig });
    expect(result).toEqual({ data: createSubscriptionExamplePayload.data });
  });

  test("omits every additional field that is not provided", async () => {
    let sentBody: unknown;
    const scope = nock(PUBSUB_BASE_URL)
      .put(PATH, (body) => {
        sentBody = body;
        return true;
      })
      .reply(200, createSubscriptionExamplePayload.data);

    await invoke(createSubscription, { ...baseParams, additionalFields: emptyAdditionalFields });

    expect(scope.isDone()).toBe(true);
    expect(sentBody).toEqual({ topic: "projects/p/topics/t" });
  });

  test("surfaces a 4xx error", async () => {
    nock(PUBSUB_BASE_URL)
      .put(PATH)
      .reply(400, { error: { code: 400, message: "Invalid resource name" } });

    await expect(
      invoke(createSubscription, { ...baseParams, additionalFields: emptyAdditionalFields }),
    ).rejects.toThrow("Invalid resource name");
  });
});
