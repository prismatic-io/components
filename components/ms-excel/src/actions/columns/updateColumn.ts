import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { updateColumnOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getColumnExamplePayload as updateColumnExamplePayload } from "../../examplePayloads/columns";
import { updateColumnInputs } from "../../inputs/columns/update";
import { getDriveOrSiteBaseUrl } from "../../util";

export const updateColumn = action({
  display: {
    label: "Update Column",
    description: "Updates a column object from a worksheet table.",
  },
  perform: async (
    context,
    {
      connection,
      workbookId,
      worksheetId,
      tableId,
      columnId,
      values,
      driveOrSiteId,
    },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const { data } = await client.patch(
      `${baseUrl}/worksheets/${worksheetId}/tables/${tableId}/columns/${columnId}`,
      {
        values,
      },
    );

    return {
      data,
    };
  },
  inputs: updateColumnInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateColumnOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return updateColumnExamplePayload;
  },

  examplePayload: updateColumnExamplePayload,
});
