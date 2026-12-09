import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listRequestTypesExamplePayload } from "../../examplePayloads";
import { listRequestTypesInputs } from "../../inputs";
import { listRequestTypesOutputSchema } from "../../outputSchemas";
import type { RequestType } from "../../types";
import { getPaginatedData } from "../../util";

export const listRequestTypes = action({
  display: {
    label: "List Request Types",
    description: "Returns all request types for a service desk.",
  },
  inputs: listRequestTypesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listRequestTypesOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, serviceDeskId, pagination, fetchAll },
  ) => {
    const { client } = await createClient(connection, context.debug.enabled);
    const { data } = await getPaginatedData<RequestType>(
      client,
      `/servicedesk/${serviceDeskId}/requesttype`,
      fetchAll,
      { params: { start: pagination.start, limit: pagination.limit } },
    );
    return { data };
  },
  examplePerform: async () => listRequestTypesExamplePayload,
  examplePayload: listRequestTypesExamplePayload,
});
