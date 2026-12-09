import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listRequestsExamplePayload } from "../../examplePayloads";
import { listRequestsInputs } from "../../inputs";
import { listRequestsOutputSchema } from "../../outputSchemas";
import type { ServiceRequest } from "../../types";
import { getPaginatedData } from "../../util";

export const listRequests = action({
  display: {
    label: "List Requests",
    description: "Returns service requests for the given service desk.",
  },
  inputs: listRequestsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listRequestsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, serviceDeskId, pagination, fetchAll },
  ) => {
    const { client } = await createClient(connection, context.debug.enabled);
    const { data } = await getPaginatedData<ServiceRequest>(
      client,
      "/request",
      fetchAll,
      {
        params: {
          start: pagination.start,
          limit: pagination.limit,
          serviceDeskId,
        },
      },
    );
    return { data };
  },
  examplePerform: async () => listRequestsExamplePayload,
  examplePayload: listRequestsExamplePayload,
});
