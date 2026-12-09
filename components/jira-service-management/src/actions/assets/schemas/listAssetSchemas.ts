import { action, outputSchema } from "@prismatic-io/spectral";
import { createAssetsClient } from "../../../client";
import { listAssetSchemasExamplePayload } from "../../../examplePayloads";
import { listAssetSchemasInputs } from "../../../inputs";
import { listAssetSchemasOutputSchema } from "../../../outputSchemas";
import type { AssetSchema } from "../../../types";
import { getAssetsPaginatedData } from "../../../util";

export const listAssetSchemas = action({
  display: {
    label: "List Asset Schemas",
    description: "Returns all Assets/CMDB object schemas in the workspace.",
  },
  inputs: listAssetSchemasInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listAssetSchemasOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, fetchAll, assetPagination, additionalQueryParams },
  ) => {
    const { client } = await createAssetsClient(
      connection,
      context.debug.enabled,
    );
    const { data } = await getAssetsPaginatedData<AssetSchema>(
      client,
      "/objectschema/list",
      fetchAll,
      {
        params: {
          ...additionalQueryParams,
          startAt: assetPagination.assetStartAt,
          maxResults: assetPagination.assetMaxResults,
        },
      },
    );
    return { data };
  },
  examplePerform: async () => listAssetSchemasExamplePayload,
  examplePayload: listAssetSchemasExamplePayload,
});
