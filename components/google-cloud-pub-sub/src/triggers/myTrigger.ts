import { trigger } from "@prismatic-io/spectral";
import { myTriggerExamplePayload } from "../examplePayloads";
import { myTriggerInputs } from "../inputs";
import { verifyPushToken } from "../util";

export const myTrigger = trigger({
  display: {
    label: "PubSub Notification",
    description:
      "Receive push messages from Google Cloud Pub/Sub when a message is published to a subscribed topic.",
  },
  perform: async (context, payload, { pushAudience, pushServiceAccountEmail }) => {
    const verificationRequested = Boolean(pushAudience || pushServiceAccountEmail);
    if (verificationRequested && !context.isSimulatedTestExecution) {
      await verifyPushToken({
        headers: payload.headers,
        audience: pushAudience,
        serviceAccountEmail: pushServiceAccountEmail,
      });
    }
    return {
      payload,
      response: { statusCode: 200, contentType: "application/json" },
    };
  },
  inputs: myTriggerInputs,
  examplePayload: myTriggerExamplePayload,
  synchronousResponseSupport: "invalid",
  scheduleSupport: "invalid",
});
