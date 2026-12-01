import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { uploadFileExamplePayload as examplePayload } from "../../examplePayloads";
import { uploadFileInputs as inputs } from "../../inputs/assets";
import { uploadFileOutputSchema } from "../../outputSchemas";

export const uploadFile = action({
  display: {
    label: "Upload File",
    description: "Upload a new file.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, filename, size, chunkSize }) => {
    const mutation = gql`
      mutation uploadFile($input: UploadFileInput!) {
        uploadFile(input: $input) {
          id
          urls
        }
      }
    `;

    const response = await createClient({
      connection,
      debug: context.debug.enabled,
      logger: context.logger,
    }).request(mutation, { input: { filename, size, chunkSize } });

    return {
      data: response,
    };
  },
  examplePerform: async () => examplePayload,
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: uploadFileOutputSchema,
  }),
  examplePayload,
});
