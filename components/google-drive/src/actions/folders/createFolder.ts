import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { FOLDER_MIME_TYPE, SHARED_DRIVE_PARAMS } from "../../constants";
import { createFolderInputs } from "../../inputs";
import { createFolderOutputSchema } from "../../outputSchemas";
import { getParentsField } from "../../util";
import { createFolderExamplePayload } from "../../examplePayloads";

export const createFolder = action({
  display: {
    label: "Create Folder",
    description: "Create a directory file",
  },
  performSafety: "notAllowed",
  perform: async (_context, { connection, folderName, parentFolderId }) => {
    const drive = createClient(connection);

    const { data } = await drive.files.create({
      requestBody: {
        name: folderName,
        ...getParentsField(parentFolderId),
        mimeType: FOLDER_MIME_TYPE,
      },
      ...SHARED_DRIVE_PARAMS,
    });

    return {
      data,
    };
  },
  inputs: createFolderInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createFolderOutputSchema,
  }),

  examplePerform: async (_context, { folderName }): Promise<{ data: unknown }> => ({
    data: {
      ...createFolderExamplePayload.data,
      name: folderName,
    },
  }),
  examplePayload: createFolderExamplePayload,
});

export default createFolder;
