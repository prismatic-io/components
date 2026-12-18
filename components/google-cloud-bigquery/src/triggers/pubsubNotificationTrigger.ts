import { trigger } from "@prismatic-io/spectral";
import { pubsubNotificationExamplePayload } from "../examplePayloads";

export const pubsubNotificationTrigger = trigger({
  display: {
    label: "PubSub Notification",
    description:
      "Receives data via webhooks from Google Cloud BigQuery when PubSub notifications are sent.",
  },
  examplePayload: pubsubNotificationExamplePayload,
  perform: async (_context, payload) => {
    return Promise.resolve({
      payload,
      response: { statusCode: 200, contentType: "application/json" },
    });
  },
  inputs: {},
  synchronousResponseSupport: "valid",
  scheduleSupport: "valid",
});
