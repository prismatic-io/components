import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { createAssetExamplePayload as examplePayload } from "../../examplePayloads";
import { createAssetInputs as inputs } from "../../inputs/assets";
import { createAssetOutputSchema } from "../../outputSchemas";

export const createAsset = action({
  display: {
    label: "Create Asset",
    description: "Create an Asset.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      tags,
      directory,
      externalId,
      fileId,
      parentId,
      title,
      additionalFields: {
        copyrightNotice,
        copyrightStatus,
        author,
        description,
        expiresAt,
        skipFileMetadata,
      },
    },
  ) => {
    const createCopyrightInput = {
      notice: copyrightNotice,
      status: copyrightStatus,
    };

    const input = {
      author,
      description,
      directory,
      externalId,
      fileId,
      parentId,
      skipFileMetadata,
      title,
      expiresAt: expiresAt || null,
      copyright: createCopyrightInput,
      tags,
    };

    const mutation = gql`
      mutation createAsset($input: CreateAssetInput!) {
        createAsset(input: $input) {
          job {
            assetId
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
    schema: createAssetOutputSchema,
  }),
  examplePayload,
});
