import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listProjectsExamplePayload } from "../../examplePayloads";
import { listProjectsInputs } from "../../inputs";
import { listProjectsOutputSchema } from "../../outputSchemas";
import { paginateResults } from "../../util/pagination";

export const listProjects = action({
  display: {
    description:
      "Lists projects to which the user has been granted any project role.",
    label: "List Projects",
  },
  examplePayload: listProjectsExamplePayload,
  inputs: listProjectsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listProjectsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (_context, { connectionInput, pagination = {}, fetchAll }) => {
    const client = createClient(connectionInput);
    return await paginateResults(
      (params) => client.projects.list(params),
      {
        maxResults: pagination.maxResults || undefined,
        pageToken: pagination.pageToken || undefined,
      },
      fetchAll,
      "projects",
    );
  },
  examplePerform: async () => listProjectsExamplePayload,
});
