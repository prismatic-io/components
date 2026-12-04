import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { updateTableOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { updateWorksheetsTablesInputs } from "../../inputs/tables/update";
import { getTableExamplePayload as updateTablesExamplePayload } from "../../examplePayloads/tables";
import { getDriveOrSiteBaseUrl } from "../../util";

export const updateTable = action({
  display: {
    label: "Update Table",
    description: "Updates a table object from a worksheet.",
  },
  perform: async (
    context,
    {
      connection,
      workbookId,
      worksheetId,
      name,
      showHeaders,
      showTotals,
      style,
      tableId,
      driveOrSiteId,
    },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const { data } = await client.patch(
      `${baseUrl}/worksheets/${worksheetId}/tables/${tableId}`,
      {
        name,
        showHeaders,
        showTotals,
        style,
      },
    );

    return {
      data,
    };
  },
  inputs: updateWorksheetsTablesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateTableOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return updateTablesExamplePayload;
  },

  examplePayload: updateTablesExamplePayload,
});
