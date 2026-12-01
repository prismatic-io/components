import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { deleteAssetExamplePayload as examplePayload } from "../../examplePayloads";
import { deleteAssetInputs as inputs } from "../../inputs/assets";
import { deleteAssetOutputSchema } from "../../outputSchemas";

export const deleteAsset = action({
  display: {
    label: "Delete Asset",
    description: "Delete an Asset.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, ...configVars }) => {
    const mutation = gql`
      mutation deleteAsset($input: DeleteAssetInput!) {
        deleteAsset(input: $input) {
          id
        }
      }
    `;
    const response = await createClient({
      connection,
      debug: context.debug.enabled,
      logger: context.logger,
    }).request(mutation, { input: { id: configVars.assetId } });

    return {
      data: response,
    };
  },
  examplePerform: async () => examplePayload,
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteAssetOutputSchema,
  }),
  examplePayload,
});
