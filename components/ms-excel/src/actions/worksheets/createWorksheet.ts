import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { createWorksheetOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getWorksheetExamplePayload as createWorksheetExamplePayload } from "../../examplePayloads/worksheets";
import { createWorksheetsInputs } from "../../inputs/worksheets/create";
import { getDriveOrSiteBaseUrl } from "../../util";

export const createWorksheet = action({
  display: {
    label: "Create Worksheet",
    description: "Creates a worksheet object inside a workbook.",
  },
  perform: async (context, { connection, workbookId, name, driveOrSiteId }) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const { data } = await client.post(`${baseUrl}/worksheets/add`, {
      name,
    });

    return {
      data,
    };
  },
  inputs: createWorksheetsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createWorksheetOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return createWorksheetExamplePayload;
  },

  examplePayload: createWorksheetExamplePayload,
});
