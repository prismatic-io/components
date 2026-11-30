import { action, outputSchema } from "@prismatic-io/spectral";
import { listWebhooksOutputSchema } from "../../outputSchemas";
import { listWebhooksInputs } from "../../inputs";
import { listWebhooksExamplePayload } from "../../examplePayloads";
import { listWebhooks } from "../../utils/webhooks";

export default action({
  display: {
    label: "List Webhooks",
    description: "List all webhooks configured for a specific list/audience.",
  },
  inputs: listWebhooksInputs,
  examplePayload: listWebhooksExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listWebhooksOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, listId }) => {
    const webhooks = await listWebhooks(
      connection,
      listId,
      context.debug.enabled,
    );
    return { data: webhooks };
  },
});
