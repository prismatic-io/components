import { action, outputSchema, PerformSafety } from "@prismatic-io/spectral";
import { listWorksheetsOutputSchema } from "../../outputSchemas";
import { createClient } from "../../client";
import { getDriveOrSiteBaseUrl, paginateResults } from "../../util";
import { listWorksheetsInputs } from "../../inputs/worksheets/list";
import { listWorksheetsExamplePayload } from "../../examplePayloads/worksheets";

export const listWorksheets = action({
  display: {
    label: "List Worksheets",
    description: "Retrieves a list of worksheet objects.",
  },
  perform: async (
    context,
    {
      connection,
      fetchAll,
      pagination = {},
      filters = {},
      $select,
      $expand,
      $format,
      workbookId,
      driveOrSiteId,
    },
  ) => {
    const { client, source } = createClient(connection, context.debug.enabled);
    const baseUrl = getDriveOrSiteBaseUrl(source, driveOrSiteId, workbookId);

    const data = await paginateResults(
      client,
      `${baseUrl}/worksheets`,
      fetchAll,
      { ...pagination, ...filters, $select, $expand, $format },
    );

    return {
      data,
    };
  },
  inputs: listWorksheetsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listWorksheetsOutputSchema,
  }),
  performSafety: PerformSafety.NOT_ALLOWED,

  examplePerform: async () => {
    return listWorksheetsExamplePayload;
  },

  examplePayload: listWorksheetsExamplePayload,
});
