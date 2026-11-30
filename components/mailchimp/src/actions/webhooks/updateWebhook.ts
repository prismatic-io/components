import { action, outputSchema } from "@prismatic-io/spectral";
import { updateWebhookOutputSchema } from "../../outputSchemas";
import { updateWebhookInputs } from "../../inputs";
import { updateWebhookExamplePayload } from "../../examplePayloads";
import { getWebhook, updateWebhook } from "../../utils/webhooks";

export default action({
  display: {
    label: "Update Webhook",
    description: "Update an existing webhook for a specific list/audience.",
  },
  inputs: updateWebhookInputs,
  examplePayload: updateWebhookExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateWebhookOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      listId,
      webhookId,
      webhookUrl,
      webhookEvents,
      webhookSources,
    },
  ) => {
    const current = await getWebhook(
      connection,
      listId,
      webhookId,
      context.debug.enabled,
    );
    const webhook = await updateWebhook(
      connection,
      listId,
      webhookId,
      current.url === webhookUrl ? undefined : webhookUrl,
      webhookEvents,
      webhookSources,
      context.debug.enabled,
    );

    return { data: webhook };
  },
  examplePerform: async () => updateWebhookExamplePayload,
});
