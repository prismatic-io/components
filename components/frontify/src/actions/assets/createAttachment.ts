import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { createAttachmentExamplePayload as examplePayload } from "../../examplePayloads";
import { createAttachmentInputs as inputs } from "../../inputs/assets";
import { createAttachmentOutputSchema } from "../../outputSchemas";

export const createAttachment = action({
  display: {
    label: "Create Attachment",
    description: "Create a new Attachment.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, ...input }) => {
    const mutation = gql`
      mutation createAttachment($input: CreateAttachmentInput!) {
        createAttachment(input: $input) {
          job {
            attachmentId
          }
        }
      }
    `;
    const response = await createClient({
      connection,
      debug: context.debug.enabled,
      logger: context.logger,
    }).request(mutation, { input: { ...input } });

    return {
      data: response,
    };
  },
  examplePerform: async () => examplePayload,
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createAttachmentOutputSchema,
  }),
  examplePayload,
});
