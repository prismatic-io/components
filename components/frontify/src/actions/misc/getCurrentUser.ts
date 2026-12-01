import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { getCurrentUserExamplePayload as examplePayload } from "../../examplePayloads";
import { getCurrentUserInputs as inputs } from "../../inputs/misc";
import { getCurrentUserOutputSchema } from "../../outputSchemas";

export const getCurrentUser = action({
  display: {
    label: "Get Current User",
    description: "Get the current User.",
  },
  performSafety: "safe",
  perform: async (context, { connection }) => {
    const query = gql`
      query getCurrentUser {
        currentUser {
          id
          email
          name
          avatar
        }
      }
    `;

    const response = await createClient({
      connection,
      debug: context.debug.enabled,
      logger: context.logger,
    }).request(query);

    return {
      data: response,
    };
  },
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getCurrentUserOutputSchema,
  }),
  examplePayload,
});
