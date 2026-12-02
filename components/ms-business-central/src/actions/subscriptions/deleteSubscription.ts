import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deleteSubscriptionExamplePayload } from "../../examplePayloads";
import { deleteSubscriptionInputs } from "../../inputs";
import { deleteSubscriptionOutputSchema } from "../../outputSchemas";
import { odataLiteral } from "../../utils";

export const deleteSubscription = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: deleteSubscriptionOutputSchema }),
  display: {
    label: "Delete Subscription",
    description: "Delete existing subscription for Microsoft Business Central.",
  },
  inputs: deleteSubscriptionInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, subscriptionId, etag }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    await client.delete(`/subscriptions('${odataLiteral(subscriptionId)}')`, {
      headers: { "If-Match": etag },
    });
    return {
      data: { success: true, id: subscriptionId, message: "Subscription deleted successfully" },
    };
  },
  examplePerform: async () => deleteSubscriptionExamplePayload,
  examplePayload: deleteSubscriptionExamplePayload,
});
