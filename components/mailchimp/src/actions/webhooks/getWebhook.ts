import { action, outputSchema } from "@prismatic-io/spectral";
import { getWebhookOutputSchema } from "../../outputSchemas";
import { getWebhookInputs } from "../../inputs";
import { getWebhookExamplePayload } from "../../examplePayloads";
import { getWebhook } from "../../utils/webhooks";

export default action({
  display: {
    label: "Get Webhook",
    description:
      "Get information about a specific webhook for a list/audience.",
  },
  inputs: getWebhookInputs,
  examplePayload: getWebhookExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getWebhookOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, listId, webhookId }) => {
    const webhook = await getWebhook(
      connection,
      listId,
      webhookId,
      context.debug.enabled,
    );
    return { data: webhook };
  },
});
