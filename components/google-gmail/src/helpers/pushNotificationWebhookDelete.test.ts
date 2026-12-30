import { loggerMock } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  flow,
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
import { pushNotificationWebhookDelete } from "./pushNotificationWebhookDelete";

const TOPIC_NAME = `projects/${PROJECT_ID}/topics/${generatePrefixedHash(TOPIC_ID, WEBHOOK_ID)}`;
const SUBSCRIPTION_NAME = `projects/${PROJECT_ID}/subscriptions/${generatePrefixedHash(SUBSCRIPTION_ID, WEBHOOK_ID)}`;

const params = {
  connection: oauthConnection,
  projectId: PROJECT_ID,
  topicId: TOPIC_ID,
  subscriptionId: SUBSCRIPTION_ID,
};

const OLD_TOPIC_NAME = `projects/old-project/topics/${generatePrefixedHash("old-topic", WEBHOOK_ID)}`;
const OLD_SUBSCRIPTION_NAME = `projects/old-project/subscriptions/${generatePrefixedHash("old-sub", WEBHOOK_ID)}`;

const createContext = (crossFlowState: Record<string, unknown> = {}) => ({
  crossFlowState,
  logger: loggerMock(),
  webhookUrls,
  flow,
});

describe("pushNotificationWebhookDelete", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  it("deletes the subscription and the topic", async () => {
    const scope = nock(PUBSUB_HOST)
      .delete(`/v1/${SUBSCRIPTION_NAME}`)
      .reply(200, {})
      .delete(`/v1/${TOPIC_NAME}`)
      .reply(200, {});

    await pushNotificationWebhookDelete(createContext(), params);

    expect(scope.isDone()).toBe(true);
  });

  it("treats a subscription and topic that are already gone as deleted", async () => {
    const scope = nock(PUBSUB_HOST)
      .delete(`/v1/${SUBSCRIPTION_NAME}`)
      .reply(404, googleErrorReply(404, "NOT_FOUND"))
      .delete(`/v1/${TOPIC_NAME}`)
      .reply(404, googleErrorReply(404, "NOT_FOUND"));
    const context = createContext();

    await pushNotificationWebhookDelete(context, params);

    expect(context.logger.warn).toHaveBeenCalledWith(
      `Subscription ${SUBSCRIPTION_NAME} was already deleted or does not exist`,
    );
    expect(context.logger.warn).toHaveBeenCalledWith(
      `Topic ${TOPIC_NAME} was already deleted or does not exist`,
    );
    expect(scope.isDone()).toBe(true);
  });

  it("also deletes a pair saved under earlier input values and forgets the names", async () => {
    const scope = nock(PUBSUB_HOST)
      .delete(`/v1/${OLD_SUBSCRIPTION_NAME}`)
      .reply(200, {})
      .delete(`/v1/${OLD_TOPIC_NAME}`)
      .reply(200, {})
      .delete(`/v1/${SUBSCRIPTION_NAME}`)
      .reply(200, {})
      .delete(`/v1/${TOPIC_NAME}`)
      .reply(200, {});
    const context = createContext({
      [WEBHOOK_ID]: {
        historyId: "1",
        topicName: OLD_TOPIC_NAME,
        subscriptionName: OLD_SUBSCRIPTION_NAME,
      },
    });

    await pushNotificationWebhookDelete(context, params);

    expect(context.crossFlowState).toEqual({ [WEBHOOK_ID]: { historyId: "1" } });
    expect(scope.isDone()).toBe(true);
  });

  it("makes no extra call when the saved pair is the current one", async () => {
    const scope = nock(PUBSUB_HOST)
      .delete(`/v1/${SUBSCRIPTION_NAME}`)
      .reply(200, {})
      .delete(`/v1/${TOPIC_NAME}`)
      .reply(200, {});
    const context = createContext({
      [WEBHOOK_ID]: { historyId: "1", topicName: TOPIC_NAME, subscriptionName: SUBSCRIPTION_NAME },
    });

    await pushNotificationWebhookDelete(context, params);

    expect(scope.isDone()).toBe(true);
  });

  it("rejects with the status code when the topic cannot be deleted", async () => {
    nock(PUBSUB_HOST)
      .delete(`/v1/${SUBSCRIPTION_NAME}`)
      .reply(200, {})
      .delete(`/v1/${TOPIC_NAME}`)
      .reply(403, googleErrorReply(403, "PERMISSION_DENIED"));

    await expect(pushNotificationWebhookDelete(createContext(), params)).rejects.toMatchObject({
      code: 403,
    });
  });
});
