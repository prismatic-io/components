import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { listTablesOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getDriveOrSiteBaseUrl, paginateResults } from "../../util";
import { listWorksheetsTablesInputs } from "../../inputs/tables/list";
import { listTablesExamplePayload } from "../../examplePayloads/tables";

export const listTables = action({
  display: {
    label: "List Tables",
    description: "Retrieves a list of tables from a worksheet.",
  },
  perform: async (
    context,
    {
      connection,
      fetchAll,
      pagination = {},
      filters = {},
      $select,
      $expand,
      $format,
      workbookId,
      worksheetId,
      driveOrSiteId,
    },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const data = await paginateResults(
      client,
      `${baseUrl}/worksheets/${worksheetId}/tables`,
      fetchAll,
      { ...pagination, ...filters, $select, $expand, $format },
    );

    return {
      data,
    };
  },
  inputs: listWorksheetsTablesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listTablesOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return listTablesExamplePayload;
  },

  examplePayload: listTablesExamplePayload,
});
