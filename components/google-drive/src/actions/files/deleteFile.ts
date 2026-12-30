import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { FILE_DELETED_MESSAGE, SHARED_DRIVE_PARAMS } from "../../constants";
import { deleteFileInputs } from "../../inputs";
import { deleteFileOutputSchema } from "../../outputSchemas";
import { deleteFileExamplePayload } from "../../examplePayloads";

export const deleteFile = action({
  display: {
    label: "Delete File",
    description: "Delete a file by file id",
  },
  performSafety: "notAllowed",
  perform: async (_context, { connection, fileId, fields }) => {
    const drive = createClient(connection);
    await drive.files.delete({
      fileId,
      fields,
      ...SHARED_DRIVE_PARAMS,
    });

    return {
      data: { success: true, id: fileId, message: FILE_DELETED_MESSAGE },
    };
  },
  inputs: deleteFileInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteFileOutputSchema,
  }),
  examplePerform: async () => deleteFileExamplePayload,
  examplePayload: deleteFileExamplePayload,
});

export default deleteFile;
