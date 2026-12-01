import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { createCollectionExamplePayload as examplePayload } from "../../examplePayloads";
import { createCollectionInputs as inputs } from "../../inputs/libraries";
import { createCollectionOutputSchema } from "../../outputSchemas";

export const createCollection = action({
  display: {
    label: "Create Collection",
    description:
      "Create a new Collection. Currently supported for Library type parent entities only.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, ...input }) => {
    const mutation = gql`
      mutation createCollection($input: CreateCollectionInput!) {
        createCollection(input: $input) {
          collection {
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
    schema: createCollectionOutputSchema,
  }),
  examplePayload,
});
