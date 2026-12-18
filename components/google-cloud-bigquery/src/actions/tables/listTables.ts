import { action, outputSchema, util } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listTablesExamplePayload } from "../../examplePayloads";
import { listTablesInputs } from "../../inputs";
import { listTablesOutputSchema } from "../../outputSchemas";
import { paginateResults } from "../../util/pagination";

export const listTables = action({
  display: {
    description: "Lists all tables in the specified dataset.",
    label: "List Tables",
  },
  examplePayload: listTablesExamplePayload,
  inputs: listTablesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listTablesOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, datasetId, projectId, pagination = {}, fetchAll },
  ) => {
    const client = createClient(connectionInput);
    return await paginateResults(
      (params) => client.tables.list(params),
      {
        datasetId,
        projectId,
        ...(pagination.maxResults && {
          maxResults: util.types.toNumber(pagination.maxResults),
        }),
        ...(pagination.pageToken && { pageToken: pagination.pageToken }),
      },
      fetchAll,
      "tables",
    );
  },
  examplePerform: async () => listTablesExamplePayload,
});
