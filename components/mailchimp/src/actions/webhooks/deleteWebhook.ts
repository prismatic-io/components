import { action, outputSchema } from "@prismatic-io/spectral";
import { deleteWebhookOutputSchema } from "../../outputSchemas";
import { deleteWebhookInputs } from "../../inputs";
import { deleteWebhookExamplePayload } from "../../examplePayloads";
import { deleteWebhook } from "../../utils/webhooks";

export default action({
  display: {
    label: "Delete Webhook",
    description: "Delete a webhook from a specific list/audience.",
  },
  inputs: deleteWebhookInputs,
  examplePayload: deleteWebhookExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteWebhookOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, { connection, listId, webhookId }) => {
    await deleteWebhook(connection, listId, webhookId, context.debug.enabled);
    return {
      data: {
        success: true,
        id: webhookId,
        message: "Webhook deleted successfully",
      },
    };
  },
  examplePerform: async () => deleteWebhookExamplePayload,
});
