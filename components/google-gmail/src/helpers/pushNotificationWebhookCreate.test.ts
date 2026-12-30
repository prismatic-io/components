import { loggerMock } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { createPushNotificationExamplePayload } from "../examplePayloads";
import {
  flow,
  GMAIL_HOST,
  googleErrorReply,
  oauthConnection,
  PROJECT_ID,
  PUBSUB_HOST,
  SUBSCRIPTION_ID,
  TOPIC_ID,
  WEBHOOK_ID,
  webhookUrls,
} from "../testHelpers";
import { generatePrefixedHash } from "../util";
import { pushNotificationWebhookCreate } from "./pushNotificationWebhookCreate";

const TOPIC_NAME = `projects/${PROJECT_ID}/topics/${generatePrefixedHash(TOPIC_ID, WEBHOOK_ID)}`;
const SUBSCRIPTION_NAME = `projects/${PROJECT_ID}/subscriptions/${generatePrefixedHash(SUBSCRIPTION_ID, WEBHOOK_ID)}`;
const SUBSCRIPTION_BODY = {
  topic: TOPIC_NAME,
  pushConfig: { pushEndpoint: webhookUrls[flow.name] },
};
const IAM_POLICY_BODY = {
  policy: {
    bindings: [
      {
        role: "roles/pubsub.publisher",
        members: ["serviceAccount:gmail-api-push@system.gserviceaccount.com"],
      },
    ],
  },
};

const STORED_STATE = {
  historyId: createPushNotificationExamplePayload.data.historyId,
  topicName: TOPIC_NAME,
  subscriptionName: SUBSCRIPTION_NAME,
};
const OLD_TOPIC_NAME = `projects/old-project/topics/${generatePrefixedHash("old-topic", WEBHOOK_ID)}`;
const OLD_SUBSCRIPTION_NAME = `projects/old-project/subscriptions/${generatePrefixedHash("old-sub", WEBHOOK_ID)}`;

const params = {
  connection: oauthConnection,
  projectId: PROJECT_ID,
  topicId: TOPIC_ID,
  subscriptionId: SUBSCRIPTION_ID,
  userId: "me",
  labelIds: [],
};

const createContext = (crossFlowState: Record<string, unknown> = {}) => ({
  crossFlowState,
  logger: loggerMock(),
  webhookUrls,
  flow,
});

const mockWatch = () =>
  nock(GMAIL_HOST)
    .post("/gmail/v1/users/me/watch", { topicName: TOPIC_NAME })
    .reply(200, createPushNotificationExamplePayload.data);

describe("pushNotificationWebhookCreate", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  it("creates the topic, its publisher policy, the subscription and the watch", async () => {
    const pubSubScope = nock(PUBSUB_HOST)
      .put(`/v1/${TOPIC_NAME}`)
      .reply(200, { name: TOPIC_NAME })
      .post(`/v1/${TOPIC_NAME}:setIamPolicy`, IAM_POLICY_BODY)
      .reply(200, IAM_POLICY_BODY.policy)
      .put(`/v1/${SUBSCRIPTION_NAME}`, SUBSCRIPTION_BODY)
      .reply(200, { name: SUBSCRIPTION_NAME, ...SUBSCRIPTION_BODY });
    const watchScope = mockWatch();
    const context = createContext();

    await pushNotificationWebhookCreate(context, params);

    expect(context.crossFlowState).toEqual({
      [WEBHOOK_ID]: STORED_STATE,
    });
    expect(pubSubScope.isDone()).toBe(true);
    expect(watchScope.isDone()).toBe(true);
  });

  it("carries on to the watch when the topic and subscription already exist", async () => {
    const pubSubScope = nock(PUBSUB_HOST)
      .put(`/v1/${TOPIC_NAME}`)
      .reply(409, googleErrorReply(409, "ALREADY_EXISTS"))
      .put(`/v1/${SUBSCRIPTION_NAME}`, SUBSCRIPTION_BODY)
      .reply(409, googleErrorReply(409, "ALREADY_EXISTS"));
    const watchScope = mockWatch();
    const context = createContext();

    await pushNotificationWebhookCreate(context, params);

    expect(context.logger.warn).toHaveBeenCalledWith(
      `Skipping creation of topic because ${TOPIC_NAME} already exists.`,
    );
    expect(context.crossFlowState).toEqual({
      [WEBHOOK_ID]: STORED_STATE,
    });
    expect(pubSubScope.isDone()).toBe(true);
    expect(watchScope.isDone()).toBe(true);
  });

  const mockCreateAll = () =>
    nock(PUBSUB_HOST)
      .put(`/v1/${TOPIC_NAME}`)
      .reply(200, { name: TOPIC_NAME })
      .post(`/v1/${TOPIC_NAME}:setIamPolicy`, IAM_POLICY_BODY)
      .reply(200, IAM_POLICY_BODY.policy)
      .put(`/v1/${SUBSCRIPTION_NAME}`, SUBSCRIPTION_BODY)
      .reply(200, { name: SUBSCRIPTION_NAME, ...SUBSCRIPTION_BODY });

  it("leaves the earlier pair in place when the new one cannot be created", async () => {
    const staleScope = nock(PUBSUB_HOST)
      .delete(`/v1/${OLD_SUBSCRIPTION_NAME}`)
      .reply(200, {})
      .delete(`/v1/${OLD_TOPIC_NAME}`)
      .reply(200, {});
    nock(PUBSUB_HOST)
      .put(`/v1/${TOPIC_NAME}`)
      .reply(403, googleErrorReply(403, "PERMISSION_DENIED"));
    const earlier = {
      historyId: "1",
      topicName: OLD_TOPIC_NAME,
      subscriptionName: OLD_SUBSCRIPTION_NAME,
    };
    const context = createContext({ [WEBHOOK_ID]: earlier });

    await expect(pushNotificationWebhookCreate(context, params)).rejects.toMatchObject({
      code: 403,
    });

    expect(staleScope.pendingMocks()).toHaveLength(2);
    expect(context.crossFlowState).toEqual({ [WEBHOOK_ID]: earlier });
  });

  it("deletes the pair saved under earlier input values once the new one is in place", async () => {
    const staleScope = nock(PUBSUB_HOST)
      .delete(`/v1/${OLD_SUBSCRIPTION_NAME}`)
      .reply(200, {})
      .delete(`/v1/${OLD_TOPIC_NAME}`)
      .reply(200, {});
    const createScope = mockCreateAll();
    mockWatch();
    const context = createContext({
      [WEBHOOK_ID]: {
        historyId: "1",
        topicName: OLD_TOPIC_NAME,
        subscriptionName: OLD_SUBSCRIPTION_NAME,
      },
    });

    await pushNotificationWebhookCreate(context, params);

    expect(staleScope.isDone()).toBe(true);
    expect(createScope.isDone()).toBe(true);
    expect(context.crossFlowState).toEqual({ [WEBHOOK_ID]: STORED_STATE });
  });

  it("still deploys when the earlier pair cannot be deleted", async () => {
    nock(PUBSUB_HOST)
      .delete(`/v1/${OLD_SUBSCRIPTION_NAME}`)
      .reply(403, googleErrorReply(403, "PERMISSION_DENIED"))
      .delete(`/v1/${OLD_TOPIC_NAME}`)
      .reply(403, googleErrorReply(403, "PERMISSION_DENIED"));
    mockCreateAll();
    mockWatch();
    const context = createContext({
      [WEBHOOK_ID]: {
        historyId: "1",
        topicName: OLD_TOPIC_NAME,
        subscriptionName: OLD_SUBSCRIPTION_NAME,
      },
    });

    await pushNotificationWebhookCreate(context, params);

    expect(context.logger.warn).toHaveBeenCalledWith(
      expect.stringContaining(`Could not delete previous topic ${OLD_TOPIC_NAME}`),
    );
    expect(context.crossFlowState).toEqual({ [WEBHOOK_ID]: STORED_STATE });
  });

  it("deletes nothing when the saved pair is unchanged or absent", async () => {
    const createScope = mockCreateAll();
    mockWatch();
    const context = createContext({ [WEBHOOK_ID]: STORED_STATE });

    await pushNotificationWebhookCreate(context, params);

    expect(createScope.isDone()).toBe(true);
    expect(nock.pendingMocks()).toEqual([]);
  });

  it("rejects with the status code on any other Pub/Sub error", async () => {
    nock(PUBSUB_HOST)
      .put(`/v1/${TOPIC_NAME}`)
      .reply(403, googleErrorReply(403, "PERMISSION_DENIED"));

    await expect(pushNotificationWebhookCreate(createContext(), params)).rejects.toMatchObject({
      code: 403,
    });
  });
});
