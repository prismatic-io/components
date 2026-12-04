import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { deleteTableOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import {
  DELETE_CONTENT_RESPONSE,
  deleteExamplePayload,
} from "../../examplePayloads/general";
import { deleteWorksheetsTablesInputs } from "../../inputs/tables/delete";
import { getDriveOrSiteBaseUrl } from "../../util";

export const deleteTable = action({
  display: {
    label: "Delete Table",
    description: "Deletes a table object from a worksheet.",
  },
  perform: async (
    context,
    { connection, workbookId, worksheetId, tableId, driveOrSiteId },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    await client.delete(
      `${baseUrl}/worksheets/${worksheetId}/tables/${tableId}`,
    );

    return {
      data: DELETE_CONTENT_RESPONSE,
    };
  },
  inputs: deleteWorksheetsTablesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteTableOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return deleteExamplePayload;
  },

  examplePayload: deleteExamplePayload,
});
