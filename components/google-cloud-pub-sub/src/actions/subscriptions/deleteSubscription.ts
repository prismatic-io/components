import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteSubscriptionExamplePayload } from "../../examplePayloads";
import { deleteSubscriptionInputs } from "../../inputs";
import { deleteSubscriptionOutputSchema } from "../../outputSchemas";

export const deleteSubscription = action({
  display: {
    label: "Delete Subscription",
    description: "Deletes an existing subscription.",
  },
  inputs: deleteSubscriptionInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteSubscriptionOutputSchema,
  }),
  examplePayload: deleteSubscriptionExamplePayload,
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, projectId, subscription, subscriptionNameOrFullFormat },
  ) => {
    const client = createClient(connectionInput);
    const subscriptionName = subscriptionNameOrFullFormat
      ? subscription
      : `projects/${projectId}/subscriptions/${subscription}`;
    const { data } = await client.projects.subscriptions.delete({
      subscription: subscriptionName,
    });
    return {
      data,
    };
  },
  examplePerform: async () => deleteSubscriptionExamplePayload,
});
