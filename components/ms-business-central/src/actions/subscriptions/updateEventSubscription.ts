import { action, outputSchema } from "@prismatic-io/spectral";
import { updateEventSubscriptionOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { updateEventSubscriptionExamplePayload } from "../../examplePayloads";
import { updateEventSubscriptionInputs } from "../../inputs";
import { odataLiteral } from "../../utils";

export const updateEventSubscription = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: updateEventSubscriptionOutputSchema }),
  display: {
    label: "Update Event Subscription",
    description: "Update existing Event subscription for Microsoft Business Central.",
  },
  inputs: updateEventSubscriptionInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, subscriptionId, etag, notificationUrl, resource }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const { data } = await client.patch(
      `/subscriptions('${odataLiteral(subscriptionId)}')`,
      {
        notificationUrl,
        resource,
      },
      {
        headers: { "If-Match": etag },
      },
    );
    return { data };
  },
  examplePerform: async () => updateEventSubscriptionExamplePayload,
  examplePayload: updateEventSubscriptionExamplePayload,
});
