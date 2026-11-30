import { Readable } from "node:stream";
import { action, outputSchema } from "@prismatic-io/spectral";
import mime from "mime-types";
import { createClient } from "../../client";
import { SHARED_DRIVE_PARAMS } from "../../constants";
import { createFileInputs } from "../../inputs";
import { createFileOutputSchema } from "../../outputSchemas";
import { createFileExamplePayload } from "../../examplePayloads";
import { getParentsField } from "../../util";

export const createFile = action({
  display: {
    label: "Create File",
    description: "Create a new file with content and metadata",
  },
  performSafety: "notAllowed",
  perform: async (_context, params) => {
    const { fileName, folderId } = params;
    const { fields } = params;
    const { data: fileData } = params.fileContent;

    const mimeType = mime.lookup(fileName) || undefined;

    const drive = createClient(params.connection);

    const { data } = await drive.files.create({
      requestBody: {
        name: fileName,
        ...getParentsField(folderId),
        mimeType,
      },
      media: {
        mimeType,
        body: Readable.from(fileData),
      },
      fields,
      ...SHARED_DRIVE_PARAMS,
    });

    return {
      data,
    };
  },
  inputs: createFileInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createFileOutputSchema,
  }),
  examplePerform: async (_context, params): Promise<{ data: unknown }> => {
    const { fileName, folderId } = params;

    return {
      data: {
        ...createFileExamplePayload.data,
        name: fileName,
        mimeType: mime.lookup(fileName) || createFileExamplePayload.data.mimeType,
        parents: folderId ? [folderId] : createFileExamplePayload.data.parents,
      },
    };
  },
  examplePayload: createFileExamplePayload,
});

export default createFile;
