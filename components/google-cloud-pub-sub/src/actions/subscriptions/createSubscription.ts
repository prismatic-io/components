import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createSubscriptionExamplePayload } from "../../examplePayloads";
import { createSubscriptionInputs } from "../../inputs";
import { createSubscriptionOutputSchema } from "../../outputSchemas";

export const createSubscription = action({
  display: {
    description: "Creates a subscription to a given topic.",
    label: "Create Subscription",
  },
  inputs: createSubscriptionInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createSubscriptionOutputSchema,
  }),
  examplePayload: createSubscriptionExamplePayload,
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, projectId, topic, additionalFields, topicNameOrFullFormat, subscription },
  ) => {
    const client = createClient(connectionInput);
    const topicName = topicNameOrFullFormat ? topic : `projects/${projectId}/topics/${topic}`;
    const { data } = await client.projects.subscriptions.create({
      name: `projects/${projectId}/subscriptions/${subscription}`,
      requestBody: {
        topic: topicName,
        pushConfig: additionalFields.pushConfig || undefined,
        bigqueryConfig: additionalFields.bigqueryConfig || undefined,
        cloudStorageConfig: additionalFields.cloudStorageConfig || undefined,
        ackDeadlineSeconds: additionalFields.ackDeadlineSeconds || undefined,
        retainAckedMessages: additionalFields.retainAckedMessages || undefined,
        messageRetentionDuration: additionalFields.messageRetentionDuration || undefined,
        labels: additionalFields.labels || undefined,
        enableMessageOrdering: additionalFields.enableMessageOrdering || undefined,
        expirationPolicy: additionalFields.expirationPolicy || undefined,
        filter: additionalFields.filter || undefined,
        deadLetterPolicy: additionalFields.deadLetterPolicy || undefined,
        retryPolicy: additionalFields.retryPolicy || undefined,
        detached: additionalFields.detached || undefined,
        enableExactlyOnceDelivery: additionalFields.enableExactlyOnceDelivery || undefined,
      },
    });
    return {
      data,
    };
  },
  examplePerform: async () => createSubscriptionExamplePayload,
});
