import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { deleteWorksheetOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { deleteWorksheetsInputs } from "../../inputs/worksheets/delete";
import {
  DELETE_CONTENT_RESPONSE,
  deleteExamplePayload,
} from "../../examplePayloads/general";
import { getDriveOrSiteBaseUrl } from "../../util";

export const deleteWorksheet = action({
  display: {
    label: "Delete Worksheet",
    description: "Deletes a worksheet from a workbook.",
  },
  perform: async (
    context,
    { connection, workbookId, worksheetId, driveOrSiteId },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    await client.delete(`${baseUrl}/worksheets/${worksheetId}`);

    return {
      data: DELETE_CONTENT_RESPONSE,
    };
  },
  inputs: deleteWorksheetsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteWorksheetOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return deleteExamplePayload;
  },

  examplePayload: deleteExamplePayload,
});
