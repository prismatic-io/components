import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { deleteCellRangeOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import {
  DELETE_CONTENT_RESPONSE,
  deleteExamplePayload,
} from "../../examplePayloads/general";
import { deleteCellRangeInputs } from "../../inputs/cells/delete";
import { getDriveOrSiteBaseUrl } from "../../util";

export const deleteCellRange = action({
  display: {
    label: "Delete Cell Range",
    description: "Deletes the cells associated with the range.",
  },
  perform: async (
    context,
    { connection, workbookId, worksheetId, shift, address, driveOrSiteId },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    await client.post(
      `${baseUrl}/worksheets/${worksheetId}/range(address='${address}')/delete`,
      {
        shift,
      },
    );

    return {
      data: DELETE_CONTENT_RESPONSE,
    };
  },
  inputs: deleteCellRangeInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteCellRangeOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return deleteExamplePayload;
  },

  examplePayload: deleteExamplePayload,
});
