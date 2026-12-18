import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listRoutinesExamplePayload } from "../../examplePayloads";
import { listRoutinesInputs } from "../../inputs";
import { listRoutinesOutputSchema } from "../../outputSchemas";
import { paginateResults } from "../../util/pagination";

export const listRoutines = action({
  display: {
    description: "Lists all routines in the specified dataset.",
    label: "List Routines",
  },
  examplePayload: listRoutinesExamplePayload,
  inputs: listRoutinesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listRoutinesOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    {
      connectionInput,
      datasetId,
      projectId,
      filter,
      readMask,
      pagination = {},
      fetchAll,
    },
  ) => {
    const client = createClient(connectionInput);
    return await paginateResults(
      (params) => client.routines.list(params),
      {
        datasetId: datasetId || undefined,
        projectId: projectId || undefined,
        filter: filter || undefined,
        pageToken: pagination.pageToken || undefined,
        maxResults: pagination.maxResults || undefined,
        readMask: readMask || undefined,
      },
      fetchAll,
      "routines",
    );
  },
  examplePerform: async () => listRoutinesExamplePayload,
});
