import { action, outputSchema } from "@prismatic-io/spectral";
import { getOneDriveClient } from "../../client";
import { deleteFileExamplePayload } from "../../examplePayloads";
import { deleteFileInputs } from "../../inputs";
import { deleteFileOutputSchema } from "../../outputSchemas";
import { handleErrors } from "../../util";

export const deleteFile = action({
  display: {
    label: "Delete File",
    description: "Deletes a file by drive ID and item ID.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, driveId, itemId }) => {
    const client = getOneDriveClient(connection, context.debug.enabled);
    await handleErrors(client.delete(`/drives/${driveId}/items/${itemId}`));
    return {
      data: { success: true, id: itemId, message: "File deleted successfully" },
    };
  },
  examplePerform: async () => deleteFileExamplePayload,
  inputs: deleteFileInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteFileOutputSchema,
  }),
  examplePayload: deleteFileExamplePayload,
});
