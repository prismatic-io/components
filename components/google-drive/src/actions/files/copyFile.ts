import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { SHARED_DRIVE_PARAMS } from "../../constants";
import { copyFileInputs } from "../../inputs";
import { copyFileOutputSchema } from "../../outputSchemas";
import { getParentsField } from "../../util";
import { copyFileExamplePayload } from "../../examplePayloads";

export const copyFile = action({
  display: {
    label: "Copy File",
    description: "Copy a file by file id",
  },
  performSafety: "notAllowed",
  perform: async (_context, { connection, fileId, fileName, folderId }) => {
    const drive = createClient(connection);
    const { data } = await drive.files.copy({
      fileId,
      requestBody: {
        ...(fileName ? { name: fileName } : {}),
        ...getParentsField(folderId),
      },
      ...SHARED_DRIVE_PARAMS,
    });

    return {
      data,
    };
  },
  inputs: copyFileInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: copyFileOutputSchema,
  }),
  examplePerform: async (_context, { fileName }): Promise<{ data: unknown }> => ({
    data: {
      ...copyFileExamplePayload.data,
      name: fileName || copyFileExamplePayload.data.name,
    },
  }),
  examplePayload: copyFileExamplePayload,
});

export default copyFile;
