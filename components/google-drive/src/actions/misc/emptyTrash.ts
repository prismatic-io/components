import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { TRASH_EMPTIED_MESSAGE } from "../../constants";
import { emptyTrashInputs } from "../../inputs";
import { emptyTrashOutputSchema } from "../../outputSchemas";
import { emptyTrashExamplePayload } from "../../examplePayloads";

export const emptyTrash = action({
  display: {
    label: "Empty Trash",
    description: "Empty the trash of deleted files",
  },
  performSafety: "notAllowed",
  perform: async (_context, { connection }) => {
    const drive = createClient(connection);
    await drive.files.emptyTrash();

    return {
      data: { success: true, message: TRASH_EMPTIED_MESSAGE },
    };
  },
  inputs: emptyTrashInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: emptyTrashOutputSchema,
  }),
  examplePerform: async () => emptyTrashExamplePayload,
  examplePayload: emptyTrashExamplePayload,
});

export default emptyTrash;
