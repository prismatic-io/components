import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { createMultipleRowsOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getRowExamplePayload as createRowExamplePayload } from "../../examplePayloads/rows";
import { createRowInputs } from "../../inputs/rows/create";
import { getDriveOrSiteBaseUrl } from "../../util";

export const createMultipleRows = action({
  display: {
    label: "Create Multiple Rows",
    description: "Adds rows to the end of a table.",
  },
  perform: async (
    context,
    {
      connection,
      workbookId,
      worksheetId,
      rowId,
      tableId,
      values,
      driveOrSiteId,
    },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const { data } = await client.post(
      `${baseUrl}/worksheets/${worksheetId}/tables/${tableId}/rows`,
      {
        values,
        index: rowId,
      },
    );

    return {
      data,
    };
  },
  inputs: {
    ...createRowInputs,
    values: {
      ...createRowInputs.values,
      required: false,
    },
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createMultipleRowsOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return createRowExamplePayload;
  },

  examplePayload: createRowExamplePayload,
});
