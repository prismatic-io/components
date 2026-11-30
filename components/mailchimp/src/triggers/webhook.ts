import { trigger } from "@prismatic-io/spectral";
import { manualWebhookExamplePayload } from "../examplePayloads";
import { webhookInputs } from "../inputs";

export const webhook = trigger({
  display: {
    label: "Webhook",
    description:
      "Receive webhook requests from Mailchimp for manually configured webhooks.",
  },
  inputs: webhookInputs,
  synchronousResponseSupport: "invalid",
  scheduleSupport: "invalid",
  perform: async (_context, payload, _inputs) => {
    return Promise.resolve({ payload });
  },
  examplePayload: manualWebhookExamplePayload,
});
