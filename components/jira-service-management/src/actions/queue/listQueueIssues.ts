import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listQueueIssuesExamplePayload } from "../../examplePayloads";
import { listQueueIssuesInputs } from "../../inputs";
import { listQueueIssuesOutputSchema } from "../../outputSchemas";
import type { Issue } from "../../types";
import { getPaginatedData } from "../../util";

export const listQueueIssues = action({
  display: {
    label: "List Queue Issues",
    description: "Returns the issues in a service desk queue.",
  },
  inputs: listQueueIssuesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listQueueIssuesOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, serviceDeskId, queueId, pagination, fetchAll },
  ) => {
    const { client } = await createClient(
      connection,
      context.debug.enabled,
      true,
    );
    const { data } = await getPaginatedData<Issue>(
      client,
      `/servicedesk/${serviceDeskId}/queue/${queueId}/issue`,
      fetchAll,
      { params: { start: pagination.start, limit: pagination.limit } },
    );
    return { data };
  },
  examplePerform: async () => listQueueIssuesExamplePayload,
  examplePayload: listQueueIssuesExamplePayload,
});
