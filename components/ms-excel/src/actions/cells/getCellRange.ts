import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { getCellRangeOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getCellsExamplePayload } from "../../examplePayloads/cells";
import { getCellRangeInputs } from "../../inputs/cells/getRange";
import { getDriveOrSiteBaseUrl } from "../../util";

export const getCellRange = action({
  display: {
    label: "Get Cell Range",
    description:
      "Retrieves the properties and relationships of a range object.",
  },
  perform: async (
    context,
    { connection, workbookId, worksheetId, driveOrSiteId },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const { data } = await client.get(
      `${baseUrl}/worksheets/${worksheetId}/range`,
    );

    return {
      data,
    };
  },
  inputs: getCellRangeInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getCellRangeOutputSchema,
  }),
  performSafety: PerformSafety.SAFE,

  examplePayload: getCellsExamplePayload,
});
