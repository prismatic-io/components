import { action, outputSchema } from "@prismatic-io/spectral";
import { createEventSubscriptionOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createEventSubscriptionExamplePayload } from "../../examplePayloads";
import { createEventSubscriptionInputs } from "../../inputs";
import { createSubscriptionFn, listSubscriptionsFn } from "../../utils";

export const createEventSubscription = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: createEventSubscriptionOutputSchema }),
  display: {
    label: "Create Event Subscription",
    description: "Create an Event subscription for Microsoft Business Central.",
  },
  inputs: createEventSubscriptionInputs,
  performSafety: "notAllowed",
  perform: async (context, { allowDuplicates, connection, notificationUrl, resource }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    if (!allowDuplicates) {
      const instanceWebhooks = new Set([notificationUrl]);
      const {
        value: [existingSubscription],
      } = await listSubscriptionsFn(client, instanceWebhooks, true);
      if (existingSubscription) {
        context.logger.info(
          "A webhook with the specified Notification URL already exists. Skipping webhook creation and returning existing webhook.",
        );
        return { data: existingSubscription };
      }
    }

    const data = await createSubscriptionFn(client, notificationUrl, resource);
    return { data };
  },
  examplePerform: async () => createEventSubscriptionExamplePayload,
  examplePayload: createEventSubscriptionExamplePayload,
});
