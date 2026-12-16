import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { updateSubscriptionExamplePayload } from "../../examplePayloads";
import { updateSubscriptionInputs } from "../../inputs";
import { updateSubscriptionOutputSchema } from "../../outputSchemas";

export const updateSubscription = action({
  display: {
    description: "Updates an existing subscription.",
    label: "Update Subscription",
  },
  inputs: updateSubscriptionInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateSubscriptionOutputSchema,
  }),
  examplePayload: updateSubscriptionExamplePayload,
  performSafety: "notAllowed",
  perform: async (
    _context,
    {
      connectionInput,
      projectId,
      topic,
      topicNameOrFullFormat,
      updateMask,
      additionalFields,
      subscriptionNameOrFullFormat,
      subscription,
    },
  ) => {
    const client = createClient(connectionInput);
    const subscriptionName = subscriptionNameOrFullFormat
      ? subscription
      : `projects/${projectId}/subscriptions/${subscription}`;
    const topicName = topicNameOrFullFormat ? topic : `projects/${projectId}/topics/${topic}`;
    const { data } = await client.projects.subscriptions.patch({
      name: subscriptionName,
      requestBody: {
        updateMask,
        subscription: {
          topic: topicName,
          name: subscriptionName,
          pushConfig: additionalFields.pushConfig || undefined,
          bigqueryConfig: additionalFields.bigqueryConfig || undefined,
          cloudStorageConfig: additionalFields.cloudStorageConfig || undefined,
          ackDeadlineSeconds: additionalFields.ackDeadlineSeconds || undefined,
          retainAckedMessages: additionalFields.retainAckedMessages,
          messageRetentionDuration: additionalFields.messageRetentionDuration || undefined,
          labels: additionalFields.labels || undefined,
          enableMessageOrdering: additionalFields.enableMessageOrdering,
          expirationPolicy: additionalFields.expirationPolicy || undefined,
          filter: additionalFields.filter || undefined,
          deadLetterPolicy: additionalFields.deadLetterPolicy || undefined,
          retryPolicy: additionalFields.retryPolicy || undefined,
          detached: additionalFields.detached,
          enableExactlyOnceDelivery: additionalFields.enableExactlyOnceDelivery,
        },
      },
    });
    return {
      data,
    };
  },
  examplePerform: async () => updateSubscriptionExamplePayload,
});
