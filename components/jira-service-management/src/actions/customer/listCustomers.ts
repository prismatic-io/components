import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listCustomersExamplePayload } from "../../examplePayloads";
import { listCustomersInputs } from "../../inputs";
import { listCustomersOutputSchema } from "../../outputSchemas";
import type { User } from "../../types";
import { getPaginatedData } from "../../util";

export const listCustomers = action({
  display: {
    label: "List Customers",
    description: "Returns customers associated with a service desk.",
  },
  inputs: listCustomersInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listCustomersOutputSchema,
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
    const { data } = await getPaginatedData<User>(
      client,
      `/servicedesk/${serviceDeskId}/customer`,
      fetchAll,
      { params: { start: pagination.start, limit: pagination.limit } },
    );
    return { data };
  },
  examplePerform: async () => listCustomersExamplePayload,
  examplePayload: listCustomersExamplePayload,
});
