import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { createFolderExamplePayload as examplePayload } from "../../examplePayloads";
import { createFolderInputs as inputs } from "../../inputs/folder";
import { createFolderOutputSchema } from "../../outputSchemas";

export const createFolder = action({
  display: {
    label: "Create Folder",
    description: "Create a new Folder.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, ...input }) => {
    const mutation = gql`
      mutation createFolder($input: CreateFolderInput!) {
        createFolder(input: $input) {
          folder {
            id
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
    schema: createFolderOutputSchema,
  }),
  examplePayload,
});
