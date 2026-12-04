import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { updateCellRangeOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { updateCellInputs } from "../../inputs/cells/update";
import { getCellsExamplePayload as updateCellsExamplePayload } from "../../examplePayloads/cells";
import { getDriveOrSiteBaseUrl } from "../../util";

export const updateCellRange = action({
  display: {
    label: "Update Cell Range",
    description: "Updates the properties of a range object.",
  },
  perform: async (
    context,
    {
      connection,
      workbookId,
      worksheetId,
      values,
      columnHidden,
      formulas,
      formulasLocal,
      formulasR1C1,
      numberFormat,
      rowHidden,
      address,
      driveOrSiteId,
    },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const { data } = await client.patch(
      `${baseUrl}/worksheets/${worksheetId}/range(address='${address}')`,
      {
        values,
        columnHidden,
        formulas,
        formulasLocal,
        formulasR1C1,
        numberFormat,
        rowHidden,
      },
    );

    return {
      data,
    };
  },
  inputs: updateCellInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateCellRangeOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return updateCellsExamplePayload;
  },

  examplePayload: updateCellsExamplePayload,
});
