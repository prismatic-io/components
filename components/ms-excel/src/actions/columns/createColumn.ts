import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { createColumnOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getColumnExamplePayload as createColumnExamplePayload } from "../../examplePayloads/columns";
import { createColumnInputs } from "../../inputs/columns/create";
import { getDriveOrSiteBaseUrl } from "../../util";

export const createColumn = action({
  display: {
    label: "Create Column",
    description: "Creates a column object inside a worksheet table.",
  },
  perform: async (
    context,
    {
      connection,
      workbookId,
      worksheetId,
      columnId,
      tableId,
      values,
      driveOrSiteId,
    },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const { data } = await client.post(
      `${baseUrl}/worksheets/${worksheetId}/tables/${tableId}/columns/add`,
      {
        values,
        index: columnId,
      },
    );

    return {
      data,
    };
  },
  inputs: createColumnInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createColumnOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return createColumnExamplePayload;
  },

  examplePayload: createColumnExamplePayload,
});
