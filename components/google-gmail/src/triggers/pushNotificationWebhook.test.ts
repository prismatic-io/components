import { defaultTriggerPayload, invokeTrigger } from "@prismatic-io/spectral/testing";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import nock from "nock";
import { pushNotificationWebhookExamplePayload } from "../examplePayloads";
import { pushNotificationWebhook } from "./pushNotificationWebhook";

const notificationBody = pushNotificationWebhookExamplePayload.payload.body.data as {
  message: { data: string; decodedData: unknown };
};

const payloadWith = (data: unknown) => {
  const payload = defaultTriggerPayload();
  payload.body = { data: structuredClone(data), contentType: "application/json" };
  return payload;
};

describe("pushNotificationWebhook", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  it("decodes the base64 message data into decodedData and answers 200", async () => {
    const { decodedData: _, ...message } = notificationBody.message;
    const payload = payloadWith({ ...notificationBody, message });

    const { result } = await invokeTrigger(pushNotificationWebhook, {}, payload);

    expect(result?.payload.body.data).toEqual(notificationBody);
    expect(result?.response).toEqual({ statusCode: 200, contentType: "text/plain" });
  });

  it("throws when the body is not a Pub/Sub push message", async () => {
    await expect(
      invokeTrigger(pushNotificationWebhook, {}, payloadWith({ unexpected: true })),
    ).rejects.toThrow("Error parsing data. Was this message sent from Gmail?");
  });

  it("throws when the message data is not base64-encoded JSON", async () => {
    const payload = payloadWith({ message: { data: "bm90IGpzb24=" } });

    await expect(invokeTrigger(pushNotificationWebhook, {}, payload)).rejects.toThrow(
      "Error parsing data. Was this message sent from Gmail?",
    );
  });
});
