import { action, outputSchema } from "@prismatic-io/spectral";
import { addWebhookOutputSchema } from "../../outputSchemas";
import { addWebhookInputs } from "../../inputs";
import { addWebhookExamplePayload } from "../../examplePayloads";
import { createWebhook } from "../../utils/webhooks";

export default action({
  display: {
    label: "Add Webhook",
    description: "Create a new webhook for a specific list/audience.",
  },
  inputs: addWebhookInputs,
  examplePayload: addWebhookExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: addWebhookOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, listId, webhookUrl, webhookEvents, webhookSources },
  ) => {
    const webhook = await createWebhook(
      connection,
      listId,
      webhookUrl,
      webhookEvents,
      webhookSources,
      context.debug.enabled,
    );

    return { data: webhook };
  },
  examplePerform: async () => addWebhookExamplePayload,
});
