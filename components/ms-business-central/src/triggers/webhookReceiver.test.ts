import { defaultTriggerPayload, invokeTrigger } from "@prismatic-io/spectral/testing";
import { describe, expect, test } from "vitest";
import { webhookReceiver } from "./webhookReceiver";

describe("webhookReceiver trigger declaration", () => {
  test("takes no schedule and has no branches", () => {
    expect(webhookReceiver.scheduleSupport).toBe("invalid");
    expect(webhookReceiver.allowsBranching).toBe(false);
  });
});

describe("webhookReceiver trigger perform", () => {
  test("echoes the validation token in the body of a text/plain 200", async () => {
    const payload = {
      ...defaultTriggerPayload(),
      queryParameters: { validationToken: "validation-token-value" },
    };

    const { result } = await invokeTrigger(webhookReceiver, {}, payload, {});

    expect(result).toMatchObject({
      response: {
        statusCode: 200,
        contentType: "text/plain; charset=utf-8",
        body: "validation-token-value",
      },
    });
  });

  test("answers a change notification with an empty 200 and passes the payload through", async () => {
    const payload = {
      ...defaultTriggerPayload(),
      body: {
        data: {
          value: [
            {
              subscriptionId: "ba1cba0177854a6091865452e017742b",
              changeType: "updated",
              resource:
                "api/v2.0/companies(5d115c9c-44e3-ea11-bb43-000d3a2feca1)/customers(7d577253-3ef0-4a0a-bb7f-8335c2596e70)",
            },
          ],
        },
        contentType: "application/json",
      },
    };

    const { result } = await invokeTrigger(webhookReceiver, {}, payload, {});

    expect(result).toMatchObject({
      payload,
      response: {
        statusCode: 200,
        contentType: "text/plain; charset=utf-8",
        body: "",
      },
    });
  });
});
