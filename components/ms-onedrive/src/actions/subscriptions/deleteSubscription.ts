import { action, outputSchema } from "@prismatic-io/spectral";
import { getOneDriveClient } from "../../client";
import { deleteSubscriptionExamplePayload } from "../../examplePayloads";
import { deleteSubscriptionInputs } from "../../inputs";
import { deleteSubscriptionOutputSchema } from "../../outputSchemas";
import { handleErrors } from "../../util";

export const deleteSubscription = action({
  display: {
    label: "Delete Subscription",
    description: "Deletes a subscription by ID.",
  },
  inputs: deleteSubscriptionInputs,
  performSafety: "notAllowed",
  perform: async (context, { oneDriveConnection, subscriptionId }) => {
    const client = getOneDriveClient(oneDriveConnection, context.debug.enabled);
    await handleErrors(client.delete(`/subscriptions/${subscriptionId}`));
    return {
      data: {
        success: true,
        id: subscriptionId,
        message: "Subscription deleted successfully",
      },
    };
  },
  examplePerform: async () => deleteSubscriptionExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteSubscriptionOutputSchema,
  }),
  examplePayload: deleteSubscriptionExamplePayload,
});
