import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { updateFolderExamplePayload as examplePayload } from "../../examplePayloads";
import { updateFolderInputs as inputs } from "../../inputs/folder";
import { updateFolderOutputSchema } from "../../outputSchemas";

export const updateFolder = action({
  display: {
    label: "Update Folder",
    description: "Update an existing Folder.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, folderId, name, description }) => {
    const input = {
      id: folderId,
      data: {
        name,
        description,
      },
    };

    const mutation = gql`
      mutation updateFolder($input: UpdateFolderInput!) {
        updateFolder(input: $input) {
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
    schema: updateFolderOutputSchema,
  }),
  examplePayload,
});
