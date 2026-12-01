import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { uninstallWebhookExamplePayload as examplePayload } from "../../examplePayloads";
import { uninstallWebhookInputs as inputs } from "../../inputs/webhooks";
import { uninstallWebhookOutputSchema } from "../../outputSchemas";

export const uninstallWebhook = action({
  display: {
    label: "Uninstall Webhook",
    description: "Uninstall a Webhook.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, webhookId }) => {
    const mutation = gql`
      mutation uninstallWebhook($input: UninstallWebhookInput!) {
        uninstallWebhook(input: $input) {
          webhook {
            id
          }
        }
      }
    `;
    const response = await createClient({
      connection,
      debug: context.debug.enabled,
      logger: context.logger,
    }).request(mutation, { input: { id: webhookId } });

    return {
      data: response,
    };
  },
  examplePerform: async () => examplePayload,
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: uninstallWebhookOutputSchema,
  }),
  examplePayload,
});
