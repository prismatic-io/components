import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { getCellOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getCellInputs } from "../../inputs/cells/get";
import { getCellsExamplePayload } from "../../examplePayloads/cells";
import { getDriveOrSiteBaseUrl } from "../../util";

export const getCell = action({
  display: {
    label: "Get Cell",
    description: "Retrieves a cell from a worksheet.",
  },
  perform: async (
    context,
    { connection, workbookId, worksheetId, column, row, driveOrSiteId },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const { data } = await client.get(
      `${baseUrl}/worksheets/${worksheetId}/range/cell(row=${row},column=${column})`,
    );

    return {
      data,
    };
  },
  inputs: getCellInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getCellOutputSchema,
  }),
  performSafety: PerformSafety.SAFE,

  examplePayload: getCellsExamplePayload,
});
