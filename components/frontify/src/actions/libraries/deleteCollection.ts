import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { deleteCollectionExamplePayload as examplePayload } from "../../examplePayloads";
import { deleteCollectionInputs as inputs } from "../../inputs/libraries";
import { deleteCollectionOutputSchema } from "../../outputSchemas";

export const deleteCollection = action({
  display: {
    label: "Delete Collection",
    description: "Delete an existing Collection.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, ...input }) => {
    const mutation = gql`
      mutation deleteCollection($input: DeleteCollectionInput!) {
        deleteCollection(input: $input) {
          id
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
    schema: deleteCollectionOutputSchema,
  }),
  examplePayload,
});
