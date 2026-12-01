import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { getAccountIdExamplePayload as examplePayload } from "../../examplePayloads";
import { getAccountIdInputs as inputs } from "../../inputs/account";
import { getAccountIdOutputSchema } from "../../outputSchemas";

export const getAccountId = action({
  display: {
    label: "Get Account ID",
    description: "Retrieve current Account ID.",
  },
  performSafety: "safe",
  perform: async (context, { connection }) => {
    const query = gql`
      query GetAccountId {
        account {
          id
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
    schema: getAccountIdOutputSchema,
  }),
  examplePayload,
});
