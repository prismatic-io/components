import { defaultTriggerPayload, invokeTrigger, loggerMock } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  createPushNotificationExamplePayload,
  getEventHistoryExamplePayload,
  managedPushNotificationEventsExamplePayload,
} from "../examplePayloads";
import {
  flow,
  GMAIL_HOST,
  INBOUND_MESSAGE_EML,
  MAILPARSER_3_5_0_INBOUND_MESSAGE,
  OAUTH_ACCESS_TOKEN,
  oauthConnection,
  PROJECT_ID,
  SUBSCRIPTION_ID,
  TOPIC_ID,
  toBase64Url,
  WEBHOOK_ID,
  webhookUrls,
} from "../testHelpers";
import { generatePrefixedHash } from "../util";
import { managedPushNotificationEvents } from "./managedPushNotificationEvents";

const STORED_HISTORY_ID = "9876543209";
const TOPIC_NAME = `projects/${PROJECT_ID}/topics/${generatePrefixedHash(TOPIC_ID, WEBHOOK_ID)}`;
const { nextPageToken: _, ...historyPage } = getEventHistoryExamplePayload.data;
const notificationBody = managedPushNotificationEventsExamplePayload.payload.body.data as {
  message: { data: string; decodedData: unknown };
  subscription: string;
};
const { decodedData: _decoded, ...encodedMessage } = notificationBody.message;

const params = {
  connection: oauthConnection,
  projectId: PROJECT_ID,
  topicId: TOPIC_ID,
  subscriptionId: SUBSCRIPTION_ID,
  labelIds: ["INBOX"],
  userId: "me",
};

const createContext = (crossFlowState: Record<string, unknown>) => ({
  crossFlowState,
  logger: loggerMock(),
  webhookUrls,
  flow,
});

const payloadWith = (data: unknown, headers: Record<string, string> = {}) => {
  const payload = defaultTriggerPayload();
  payload.headers = headers;
  payload.body = { data: structuredClone(data), contentType: "application/json" };
  return payload;
};

describe("managedPushNotificationEvents", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  it("decodes the notification, adds the messages since the stored history ID and advances it", async () => {
    const scope = nock(GMAIL_HOST)
      .get("/gmail/v1/users/me/history")
      .query({ startHistoryId: STORED_HISTORY_ID, maxResults: "500" })
      .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
      .reply(200, historyPage)
      .get(`/gmail/v1/users/me/messages/${historyPage.history[0].messages[0].id}`)
      .query({ format: "raw" })
      .times(historyPage.history.length)
      .reply(200, { raw: toBase64Url(INBOUND_MESSAGE_EML) });
    const crossFlowState: Record<string, unknown> = {
      [WEBHOOK_ID]: { historyId: STORED_HISTORY_ID },
    };

    const { result } = await invokeTrigger(
      managedPushNotificationEvents,
      createContext(crossFlowState),
      payloadWith({ ...notificationBody, message: encodedMessage }),
      params,
    );

    expect(result).toMatchObject({
      branch: "Push Notifications",
      response: { statusCode: 200, contentType: "text/plain" },
    });
    expect(result?.payload.body.data).toEqual({
      ...notificationBody,
      messages: historyPage.history.map(() => MAILPARSER_3_5_0_INBOUND_MESSAGE),
    });
    expect(crossFlowState[WEBHOOK_ID]).toEqual({ historyId: historyPage.historyId });
    expect(scope.isDone()).toBe(true);
  });

  it("reads history and messages for the Gmail User ID and keeps the saved resource names", async () => {
    const user = "ada@example.com";
    const scope = nock(GMAIL_HOST)
      .get(`/gmail/v1/users/${encodeURIComponent(user)}/history`)
      .query({ startHistoryId: STORED_HISTORY_ID, maxResults: "500" })
      .reply(200, historyPage)
      .get(
        `/gmail/v1/users/${encodeURIComponent(user)}/messages/${historyPage.history[0].messages[0].id}`,
      )
      .query({ format: "raw" })
      .times(historyPage.history.length)
      .reply(200, { raw: toBase64Url(INBOUND_MESSAGE_EML) });
    const saved = { topicName: TOPIC_NAME, subscriptionName: "projects/p/subscriptions/s" };
    const crossFlowState: Record<string, unknown> = {
      [WEBHOOK_ID]: { historyId: STORED_HISTORY_ID, ...saved },
    };

    await invokeTrigger(
      managedPushNotificationEvents,
      createContext(crossFlowState),
      payloadWith({ ...notificationBody, message: encodedMessage }),
      { ...params, userId: user },
    );

    expect(crossFlowState[WEBHOOK_ID]).toEqual({ historyId: historyPage.historyId, ...saved });
    expect(scope.isDone()).toBe(true);
  });

  it("throws when cross-flow state holds no history ID", async () => {
    await expect(
      invokeTrigger(
        managedPushNotificationEvents,
        createContext({}),
        payloadWith({ ...notificationBody, message: encodedMessage }),
        params,
      ),
    ).rejects.toThrow("History ID not found in cross flow state.");
  });

  it("throws when the body is not a Pub/Sub push message", async () => {
    await expect(
      invokeTrigger(
        managedPushNotificationEvents,
        createContext({ [WEBHOOK_ID]: { historyId: STORED_HISTORY_ID } }),
        payloadWith({ unexpected: true }),
        params,
      ),
    ).rejects.toThrow("Error parsing data. Was this message sent from Gmail?");
  });

  it("renews the watch on a scheduled invocation and takes the Log Messages branch", async () => {
    const scope = nock(GMAIL_HOST)
      .post("/gmail/v1/users/me/watch", { topicName: TOPIC_NAME, labelIds: ["INBOX"] })
      .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
      .reply(200, createPushNotificationExamplePayload.data);
    const crossFlowState: Record<string, unknown> = {
      [WEBHOOK_ID]: { historyId: STORED_HISTORY_ID },
    };

    const { result } = await invokeTrigger(
      managedPushNotificationEvents,
      createContext(crossFlowState),
      payloadWith({}, { "Prismatic-Invoke-Type": "Scheduled" }),
      params,
    );

    expect(result).toMatchObject({
      branch: "Log Messages",
      response: { statusCode: 200, contentType: "text/plain" },
    });
    expect(crossFlowState[WEBHOOK_ID]).toEqual({ historyId: STORED_HISTORY_ID });
    expect(scope.isDone()).toBe(true);
  });
});
