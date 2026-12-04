import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { listRowsOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getDriveOrSiteBaseUrl, paginateResults } from "../../util";
import { listRowsInputs } from "../../inputs/rows/list";
import { listRowsExamplePayload } from "../../examplePayloads/rows";

export const listRows = action({
  display: {
    label: "List Rows",
    description: "Retrieves a list of rows from a worksheet table.",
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
      `${baseUrl}/worksheets/${worksheetId}/tables/${tableId}/rows`,
      fetchAll,
      { ...pagination, ...filters, $select, $expand, $format },
    );

    return {
      data,
    };
  },
  inputs: listRowsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listRowsOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return listRowsExamplePayload;
  },

  examplePayload: listRowsExamplePayload,
});
