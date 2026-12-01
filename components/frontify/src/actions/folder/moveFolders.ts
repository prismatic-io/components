import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { moveFoldersExamplePayload as examplePayload } from "../../examplePayloads";
import { moveFoldersInputs as inputs } from "../../inputs/folder";
import { moveFoldersOutputSchema } from "../../outputSchemas";

export const moveFolders = action({
  display: {
    label: "Move Folders",
    description:
      "Move existing Folder item(s) to the given Library, Workspace or Folder destination. Only moves within the same Library/Workspace are supported by this operation.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, ...input }) => {
    const mutation = gql`
      mutation moveFolders($input: MoveFoldersInput!) {
        moveFolders(input: $input) {
          ids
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
    schema: moveFoldersOutputSchema,
  }),
  examplePayload,
});
