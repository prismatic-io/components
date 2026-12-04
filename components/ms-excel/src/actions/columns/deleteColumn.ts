import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { deleteColumnOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import {
  DELETE_CONTENT_RESPONSE,
  deleteExamplePayload,
} from "../../examplePayloads/general";
import { deleteColumnInputs } from "../../inputs/columns/delete";
import { getDriveOrSiteBaseUrl } from "../../util";

export const deleteColumn = action({
  display: {
    label: "Delete Column",
    description: "Deletes a column object from a worksheet table.",
  },
  perform: async (
    context,
    { connection, workbookId, worksheetId, tableId, columnId, driveOrSiteId },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    await client.delete(
      `${baseUrl}/worksheets/${worksheetId}/tables/${tableId}/columns/${columnId}`,
    );

    return {
      data: DELETE_CONTENT_RESPONSE,
    };
  },
  inputs: deleteColumnInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteColumnOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return deleteExamplePayload;
  },

  examplePayload: deleteExamplePayload,
});
