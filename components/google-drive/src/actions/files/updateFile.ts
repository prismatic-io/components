import { Readable } from "node:stream";
import { action, outputSchema, util } from "@prismatic-io/spectral";
import mime from "mime-types";
import { createClient } from "../../client";
import { SHARED_DRIVE_PARAMS } from "../../constants";
import { updateFileInputs } from "../../inputs";
import { updateFileOutputSchema } from "../../outputSchemas";
import { updateFileExamplePayload } from "../../examplePayloads";

export const updateFile = action({
  display: {
    label: "Update File",
    description: "Updates a file's name, content, or both by ID.",
  },
  performSafety: "notAllowed",
  perform: async (_context, params) => {
    const { fileId, fileName, fileContent, fields } = params;

    const mimeType = (fileName && mime.lookup(fileName)) || undefined;

    const drive = createClient(params.connection);

    const media = fileContent ? { mimeType, body: Readable.from(fileContent.data) } : undefined;

    const { data } = await drive.files.update({
      fileId,
      requestBody: {
        ...(fileName ? { name: fileName } : {}),
        ...(media && mimeType ? { mimeType } : {}),
      },
      media,
      fields,
      ...SHARED_DRIVE_PARAMS,
    });

    return {
      data,
    };
  },
  inputs: updateFileInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateFileOutputSchema,
  }),
  examplePerform: async (_context, params): Promise<{ data: unknown }> => {
    const fileName = util.types.toString(params.fileName);

    return {
      data: {
        ...updateFileExamplePayload.data,
        id: params.fileId,
        name: fileName || updateFileExamplePayload.data.name,
        mimeType: mime.lookup(fileName) || updateFileExamplePayload.data.mimeType,
      },
    };
  },
  examplePayload: updateFileExamplePayload,
});

export default updateFile;
