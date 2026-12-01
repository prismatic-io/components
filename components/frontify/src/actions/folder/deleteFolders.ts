import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { deleteFoldersExamplePayload as examplePayload } from "../../examplePayloads";
import { deleteFoldersInputs as inputs } from "../../inputs/folder";
import { deleteFoldersOutputSchema } from "../../outputSchemas";

export const deleteFolders = action({
  display: {
    label: "Delete Folders",
    description: "Delete existing Folders.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, folderIds }) => {
    const mutation = gql`
      mutation deleteFolders($input: DeleteFoldersInput!) {
        deleteFolders(input: $input) {
          ids
        }
      }
    `;
    const response = await createClient({
      connection,
      debug: context.debug.enabled,
      logger: context.logger,
    }).request(mutation, { input: { ids: folderIds } });

    return {
      data: response,
    };
  },
  examplePerform: async () => examplePayload,
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteFoldersOutputSchema,
  }),
  examplePayload,
});
