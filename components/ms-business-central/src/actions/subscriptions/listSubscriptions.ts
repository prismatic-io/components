import { action, outputSchema } from "@prismatic-io/spectral";
import { listSubscriptionsOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listSubscriptionsExamplePayload } from "../../examplePayloads";
import { listSubscriptionsInputs } from "../../inputs";
import { listSubscriptionsFn } from "../../utils";

export const listSubscriptions = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listSubscriptionsOutputSchema }),
  display: {
    label: "List Subscriptions",
    description: "List all subscriptions for Microsoft Business Central.",
  },
  inputs: listSubscriptionsInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, showInstanceWebhooks }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const instanceWebhooks = new Set(Object.values(context.webhookUrls));
    const data = await listSubscriptionsFn(client, instanceWebhooks, showInstanceWebhooks);
    return {
      data,
    };
  },
  examplePerform: async () => listSubscriptionsExamplePayload,
  examplePayload: listSubscriptionsExamplePayload,
});
