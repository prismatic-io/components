import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { installWebhookExamplePayload as examplePayload } from "../../examplePayloads";
import { installWebhookInputs as inputs } from "../../inputs/webhooks";
import { installWebhookOutputSchema } from "../../outputSchemas";

export const installWebhook = action({
  display: {
    label: "Install Webhook",
    description: "Install a Webhook onto a Workspace Project or Library.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, ...input }) => {
    const mutation = gql`
      mutation installWebhook($input: InstallProjectWebhookInput!) {
        installProjectWebhook(input: $input) {
          webhook {
            id
            creator {
              id
              email
              name
            }
            createdAt
            name
            notificationUrl
            secret
          }
        }
      }
    `;
    const response = await createClient({
      connection,
      debug: context.debug.enabled,
      logger: context.logger,
    }).request(mutation, { input });

    return {
      data: response,
    };
  },
  examplePerform: async () => examplePayload,
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: installWebhookOutputSchema,
  }),
  examplePayload,
});
