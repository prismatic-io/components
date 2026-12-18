import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listJobsExamplePayload } from "../../examplePayloads";
import { listJobsInputs } from "../../inputs";
import { listJobsOutputSchema } from "../../outputSchemas";
import { paginateResults } from "../../util/pagination";

export const listJobs = action({
  display: {
    description: "Lists all jobs started in the specified project.",
    label: "List Jobs",
  },
  examplePayload: listJobsExamplePayload,
  inputs: listJobsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listJobsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    {
      connectionInput,
      projectId,
      filters = {},
      stateFilter,
      pagination = {},
      fetchAll,
    },
  ) => {
    const client = createClient(connectionInput);
    return await paginateResults(
      (params) => client.jobs.list(params),
      {
        projectId: projectId || undefined,
        pageToken: pagination.pageToken || undefined,
        allUsers: filters.allUsers,
        maxResults: pagination.maxResults || undefined,
        minCreationTime: filters.minCreationTime || undefined,
        maxCreationTime: filters.maxCreationTime || undefined,
        projection: filters.projection || undefined,
        stateFilter: stateFilter || undefined,
        parentJobId: filters.parentJobId || undefined,
      },
      fetchAll,
      "jobs",
    );
  },
  examplePerform: async () => listJobsExamplePayload,
});
