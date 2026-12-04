import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { getWorksheetOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getWorksheetsInputs } from "../../inputs/worksheets/get";
import { getWorksheetExamplePayload } from "../../examplePayloads/worksheets";
import { getDriveOrSiteBaseUrl } from "../../util";

export const getWorksheet = action({
  display: {
    label: "Get Worksheet",
    description: "Retrieves a worksheet object from a workbook.",
  },
  perform: async (
    context,
    { connection, workbookId, worksheetId, driveOrSiteId },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const { data } = await client.get(`${baseUrl}/worksheets/${worksheetId}`);

    return {
      data,
    };
  },
  inputs: getWorksheetsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getWorksheetOutputSchema,
  }),
  performSafety: PerformSafety.SAFE,

  examplePayload: getWorksheetExamplePayload,
});
