import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { updateCollectionExamplePayload as examplePayload } from "../../examplePayloads";
import { updateCollectionInputs as inputs } from "../../inputs/libraries";
import { updateCollectionOutputSchema } from "../../outputSchemas";

export const updateCollection = action({
  display: {
    label: "Update Collection",
    description: "Update an existing Collection.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, collectionId, name }) => {
    const mutation = gql`
      mutation updateCollection($input: UpdateCollectionInput!) {
        updateCollection(input: $input) {
          collection {
            id
          }
        }
      }
    `;

    const input = {
      collectionId,
      data: {
        name,
      },
    };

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
    schema: updateCollectionOutputSchema,
  }),
  examplePayload,
});
