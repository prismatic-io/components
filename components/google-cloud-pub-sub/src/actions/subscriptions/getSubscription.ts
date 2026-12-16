import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getSubscriptionExamplePayload } from "../../examplePayloads";
import { getSubscriptionInputs } from "../../inputs";
import { getSubscriptionOutputSchema } from "../../outputSchemas";

export const getSubscription = action({
  display: {
    label: "Get Subscription",
    description: "Gets the configuration details of a subscription.",
  },
  inputs: getSubscriptionInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getSubscriptionOutputSchema,
  }),
  examplePayload: getSubscriptionExamplePayload,
  performSafety: "safe",
  perform: async (
    _context,
    { connectionInput, projectId, subscription, subscriptionNameOrFullFormat },
  ) => {
    const client = createClient(connectionInput);
    const subscriptionName = subscriptionNameOrFullFormat
      ? subscription
      : `projects/${projectId}/subscriptions/${subscription}`;
    const { data } = await client.projects.subscriptions.get({
      subscription: subscriptionName,
    });
    return {
      data,
    };
  },
});
