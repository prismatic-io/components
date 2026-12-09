import { action, outputSchema } from "@prismatic-io/spectral";
import { createAssetsClient } from "../../../client";
import { deleteAssetObjectExamplePayload } from "../../../examplePayloads";
import { deleteAssetObjectInputs } from "../../../inputs";
import { deleteAssetObjectOutputSchema } from "../../../outputSchemas";

export const deleteAssetObject = action({
  display: {
    label: "Delete Asset Object",
    description: "Deletes an Assets/CMDB object by ID.",
  },
  inputs: deleteAssetObjectInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteAssetObjectOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, { connection, assetObjectId }) => {
    const { client } = await createAssetsClient(
      connection,
      context.debug.enabled,
    );
    await client.delete(`/object/${assetObjectId}`);
    return {
      data: {
        success: true,
        id: assetObjectId,
        message: "Asset object deleted successfully",
      },
    };
  },
  examplePerform: async (_context, { assetObjectId }) => ({
    data: { ...deleteAssetObjectExamplePayload.data, id: assetObjectId },
  }),
  examplePayload: deleteAssetObjectExamplePayload,
});
