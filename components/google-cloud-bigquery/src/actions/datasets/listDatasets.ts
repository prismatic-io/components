import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listDatasetsExamplePayload } from "../../examplePayloads";
import { listDatasetsInputs } from "../../inputs";
import { listDatasetsOutputSchema } from "../../outputSchemas";
import { paginateResults } from "../../util/pagination";

export const listDatasets = action({
  display: {
    description:
      "Lists all datasets in the specified project to which the user has been granted the READER dataset role.",
    label: "List Datasets",
  },
  examplePayload: listDatasetsExamplePayload,
  inputs: listDatasetsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listDatasetsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, projectId, all, filter, pagination = {}, fetchAll },
  ) => {
    const client = createClient(connectionInput);
    return await paginateResults(
      (params) => client.datasets.list(params),
      {
        projectId: projectId || undefined,
        pageToken: pagination.pageToken || undefined,
        all,
        filter: filter || undefined,
        maxResults: pagination.maxResults || undefined,
      },
      fetchAll,
      "datasets",
    );
  },
  examplePerform: async () => listDatasetsExamplePayload,
});
