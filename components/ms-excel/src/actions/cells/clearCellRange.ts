import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { clearCellRangeOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { clearCellInputs } from "../../inputs/cells/clear";
import {
  CLEAR_CONTENT_RESPONSE,
  clearExamplePayload,
} from "../../examplePayloads/general";
import { getDriveOrSiteBaseUrl } from "../../util";

export const clearCellRange = action({
  display: {
    label: "Clear Cell Range",
    description: "Clears range values such as format, fill, and border.",
  },
  perform: async (
    context,
    { connection, workbookId, worksheetId, applyTo, address, driveOrSiteId },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    await client.post(
      `${baseUrl}/worksheets/${worksheetId}/range(address='${address}')/clear`,
      {
        applyTo,
      },
    );

    return {
      data: CLEAR_CONTENT_RESPONSE,
    };
  },
  inputs: clearCellInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: clearCellRangeOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return clearExamplePayload;
  },

  examplePayload: clearExamplePayload,
});
