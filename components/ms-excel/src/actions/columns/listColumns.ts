import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { listColumnsOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { listColumnsInputs } from "../../inputs/columns/list";
import { listColumnsExamplePayload } from "../../examplePayloads/columns";
import { getDriveOrSiteBaseUrl, paginateResults } from "../../util";

export const listColumns = action({
  display: {
    label: "List Columns",
    description: "Retrieves a list of columns from a worksheet table.",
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
      tableId,
      driveOrSiteId,
    },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const data = await paginateResults(
      client,
      `${baseUrl}/worksheets/${worksheetId}/tables/${tableId}/columns`,
      fetchAll,
      { ...pagination, ...filters, $select, $expand, $format },
    );

    return {
      data,
    };
  },
  inputs: listColumnsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listColumnsOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return listColumnsExamplePayload;
  },

  examplePayload: listColumnsExamplePayload,
});
