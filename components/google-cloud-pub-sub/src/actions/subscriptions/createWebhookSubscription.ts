import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createWebhookSubscriptionExamplePayload } from "../../examplePayloads";
import { createWebhookSubscriptionInputs } from "../../inputs";
import { createWebhookSubscriptionOutputSchema } from "../../outputSchemas";

export const createWebhookSubscription = action({
  display: {
    label: "Create Webhook Subscription",
    description: "Creates a webhook subscription to a given topic.",
  },
  inputs: createWebhookSubscriptionInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createWebhookSubscriptionOutputSchema,
  }),
  examplePayload: createWebhookSubscriptionExamplePayload,
  performSafety: "notAllowed",
  perform: async ({ logger }, params) => {
    const client = createClient(params.connectionInput);
    const topicName = params.topicNameOrFullFormat
      ? params.topic
      : `projects/${params.projectId}/topics/${params.topic}`;
    const subscriptionName = `projects/${params.projectId}/subscriptions/${params.subscription}`;
    try {
      const { data } = await client.projects.subscriptions.create({
        name: subscriptionName,
        requestBody: {
          topic: topicName,
          pushConfig: {
            pushEndpoint: params.webhookUrl,
          },
        },
      });
      return { data: { ...data, alreadyExisted: false } };
    } catch (error: unknown) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === 409) {
        logger.warn("Skipping creation of subscription because it already exists.");
        const { data } = await client.projects.subscriptions.get({
          subscription: subscriptionName,
        });
        return { data: { ...data, alreadyExisted: true } };
      }
      throw error;
    }
  },
  examplePerform: async () => createWebhookSubscriptionExamplePayload,
});
