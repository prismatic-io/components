import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { createRowOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getRowExamplePayload as createRowExamplePayload } from "../../examplePayloads/rows";
import { createRowInputs } from "../../inputs/rows/create";
import { getDriveOrSiteBaseUrl } from "../../util";

export const createRow = action({
  display: {
    label: "Create Row",
    description: "Creates a row object inside a worksheet table.",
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
      `${baseUrl}/worksheets/${worksheetId}/tables/${tableId}/rows/add`,
      {
        values,
        index: rowId,
      },
    );

    return {
      data,
    };
  },
  inputs: createRowInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createRowOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return createRowExamplePayload;
  },

  examplePayload: createRowExamplePayload,
});
