import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { getLibraryExamplePayload as examplePayload } from "../../examplePayloads";
import { getLibraryInputs as inputs } from "../../inputs/libraries";
import { getLibraryOutputSchema } from "../../outputSchemas";

export const getLibrary = action({
  display: {
    label: "Get Library",
    description: "Retrieve a Library by its ID.",
  },
  performSafety: "safe",
  perform: async (context, { connection, libraryId }) => {
    const query = gql`
      query getLibrary($libraryId: ID!) {
        library(id: $libraryId) {
          __typename
          id
          name
          color {
            red
            green
            blue
            alpha
          }
          licenses {
            id
            title
            license
            addByDefault
            requireConsensus
          }
          customMetadataProperties {
            id
            creator {
              id
              name
              email
            }
            createdAt
            modifier {
              id
              name
              email
            }
            modifiedAt
            name
            type {
              name
            }
            isRequired
            defaultValue
          }
        }
      }
    `;
    const response = await createClient({
      connection,
      debug: context.debug.enabled,
      logger: context.logger,
    }).request(query, { libraryId });

    return {
      data: response,
    };
  },
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getLibraryOutputSchema,
  }),
  examplePayload,
});
