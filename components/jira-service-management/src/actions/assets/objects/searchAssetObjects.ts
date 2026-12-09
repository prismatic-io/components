import { action, outputSchema } from "@prismatic-io/spectral";
import { createAssetsClient } from "../../../client";
import { searchAssetObjectsExamplePayload } from "../../../examplePayloads";
import { searchAssetObjectsInputs } from "../../../inputs";
import { searchAssetObjectsOutputSchema } from "../../../outputSchemas";

export const searchAssetObjects = action({
  display: {
    label: "Search Asset Objects",
    description:
      "Searches Assets/CMDB objects using AQL (Asset Query Language).",
  },
  inputs: searchAssetObjectsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: searchAssetObjectsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, assetQL, assetIncludeAttributes, assetPagination },
  ) => {
    const { client } = await createAssetsClient(
      connection,
      context.debug.enabled,
    );

    const { data } = await client.post(
      "/object/aql",
      { qlQuery: assetQL },
      {
        params: {
          includeAttributes: assetIncludeAttributes,
          startAt: assetPagination.assetStartAt,
          maxResults: assetPagination.assetMaxResults,
        },
      },
    );
    return { data };
  },
  examplePerform: async () => searchAssetObjectsExamplePayload,
  examplePayload: searchAssetObjectsExamplePayload,
});
