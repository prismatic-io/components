import { action, outputSchema } from "@prismatic-io/spectral";
import { createGeminiClient } from "../../client";
import { DELETE_SUCCESS_MESSAGE } from "../../constants";
import { deleteFileExamplePayload as examplePayload } from "../../examplePayloads/files";
import { deleteFileInputs } from "../../inputs/files";
import { deleteFileOutputSchema } from "../../outputSchemas";

export const deleteFile = action({
  display: {
    label: "Delete File",
    description: "Deletes a file from Google Gemini.",
  },
  inputs: deleteFileInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, fileName }) => {
    const client = createGeminiClient(connection);
    await client.files.delete({
      name: fileName,
    });
    return {
      data: DELETE_SUCCESS_MESSAGE,
    };
  },
  examplePerform: async () => examplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteFileOutputSchema,
  }),
  examplePayload,
});
