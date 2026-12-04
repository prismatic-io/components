import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { getTableOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getWorksheetsTablesInputs } from "../../inputs/tables/get";
import { getTableExamplePayload } from "../../examplePayloads/tables";
import { getDriveOrSiteBaseUrl } from "../../util";

export const getTable = action({
  display: {
    label: "Get Table",
    description: "Retrieves a table object from a worksheet.",
  },
  perform: async (
    context,
    { connection, workbookId, worksheetId, tableId, driveOrSiteId },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const { data } = await client.get(
      `${baseUrl}/worksheets/${worksheetId}/tables/${tableId}`,
    );

    return {
      data,
    };
  },
  inputs: getWorksheetsTablesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getTableOutputSchema,
  }),
  performSafety: PerformSafety.SAFE,

  examplePayload: getTableExamplePayload,
});
