import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deleteAllInstanceSubscriptionsExamplePayload } from "../../examplePayloads";
import { deleteAllInstanceSubscriptionsInputs } from "../../inputs";
import { deleteAllInstanceSubscriptionsOutputSchema } from "../../outputSchemas";
import { deleteAllSubscriptionsFn } from "../../utils";

export const deleteAllInstanceSubscriptions = action({
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteAllInstanceSubscriptionsOutputSchema,
  }),
  display: {
    label: "Delete All Instance Subscriptions",
    description: "Delete all subscriptions pointed at this instance.",
  },
  inputs: deleteAllInstanceSubscriptionsInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const instanceWebhooks = new Set(Object.values(context.webhookUrls));
    const subscriptionsToRemove = await deleteAllSubscriptionsFn(client, instanceWebhooks);

    return { data: { subscriptionsRemoved: subscriptionsToRemove } };
  },
  examplePerform: async () => deleteAllInstanceSubscriptionsExamplePayload,
  examplePayload: deleteAllInstanceSubscriptionsExamplePayload,
});
