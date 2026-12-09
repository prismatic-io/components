import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listQueuesExamplePayload } from "../../examplePayloads";
import { listQueuesInputs } from "../../inputs";
import { listQueuesOutputSchema } from "../../outputSchemas";
import type { Queue } from "../../types";
import { getPaginatedData } from "../../util";

export const listQueues = action({
  display: {
    label: "List Queues",
    description: "Returns queues for a service desk.",
  },
  inputs: listQueuesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listQueuesOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, serviceDeskId, pagination, fetchAll },
  ) => {
    const { client } = await createClient(
      connection,
      context.debug.enabled,
      true,
    );
    const { data } = await getPaginatedData<Queue>(
      client,
      `/servicedesk/${serviceDeskId}/queue`,
      fetchAll,
      { params: { start: pagination.start, limit: pagination.limit } },
    );
    return { data };
  },
  examplePerform: async () => listQueuesExamplePayload,
  examplePayload: listQueuesExamplePayload,
});
