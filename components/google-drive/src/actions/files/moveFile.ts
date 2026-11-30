import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { SHARED_DRIVE_PARAMS } from "../../constants";
import { moveFileInputs } from "../../inputs";
import { moveFileOutputSchema } from "../../outputSchemas";
import { moveFileExamplePayload } from "../../examplePayloads";

export const moveFile = action({
  display: {
    label: "Move File",
    description: "Move a file by file ID",
  },
  performSafety: "notAllowed",
  perform: async (_context, { connection, fileId, folderId }) => {
    const drive = createClient(connection);
    const { data: file } = await drive.files.get({
      fileId,
      fields: "parents",
      ...SHARED_DRIVE_PARAMS,
    });
    const previousParents = (file.parents ?? []).join(",");
    const { data } = await drive.files.update({
      fileId,
      addParents: folderId,
      ...(previousParents ? { removeParents: previousParents } : {}),
      ...SHARED_DRIVE_PARAMS,
    });

    return { data };
  },
  inputs: moveFileInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: moveFileOutputSchema,
  }),
  examplePerform: async (): Promise<{ data: unknown }> => moveFileExamplePayload,
  examplePayload: moveFileExamplePayload,
});

export default moveFile;
