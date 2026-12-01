import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { deleteAttachmentExamplePayload as examplePayload } from "../../examplePayloads";
import { deleteAttachmentInputs as inputs } from "../../inputs/assets";
import { deleteAttachmentOutputSchema } from "../../outputSchemas";

export const deleteAttachment = action({
  display: {
    label: "Delete Attachment",
    description: "Delete an existing Attachment.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, attachmentId }) => {
    const mutation = gql`
      mutation deleteAttachment($input: DeleteAttachmentInput!) {
        deleteAttachment(input: $input) {
          id
        }
      }
    `;

    const response = await createClient({
      connection,
      debug: context.debug.enabled,
      logger: context.logger,
    }).request(mutation, { input: { id: attachmentId } });

    return {
      data: response,
    };
  },
  examplePerform: async () => examplePayload,
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteAttachmentOutputSchema,
  }),
  examplePayload,
});
