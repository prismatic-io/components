import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { createTableOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { createWorksheetsTablesInputs } from "../../inputs/tables/create";
import { getTableExamplePayload as createTablesExamplePayload } from "../../examplePayloads/tables";
import { getDriveOrSiteBaseUrl } from "../../util";

export const createTable = action({
  display: {
    label: "Create Table",
    description: "Creates a table object inside a worksheet.",
  },
  perform: async (
    context,
    { connection, workbookId, address, hasHeaders, worksheetId, driveOrSiteId },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const { data } = await client.post(
      `${baseUrl}/worksheets/${worksheetId}/tables/add`,
      {
        address,
        hasHeaders,
      },
    );

    return {
      data,
    };
  },
  inputs: createWorksheetsTablesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createTableOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return createTablesExamplePayload;
  },

  examplePayload: createTablesExamplePayload,
});
