import { action, outputSchema } from "@prismatic-io/spectral";
import { listCustomersOutputSchema } from "../../../outputSchemas";
import { listCustomersExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { listCustomersInputs } from "../../../inputs";
import { paginatedRequest } from "../../../utils/pagination";

export const listCustomers = action({
  display: {
    label: "List Customers",
    description: "Get information about a store's customers",
  },
  examplePayload: listCustomersExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listCustomersOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    return paginatedRequest({
      client,
      endpoint: `/ecommerce/stores/${encodeURIComponent(params.storeId)}/customers`,
      dataKey: "customers",
      fetchAll: params.fetchAll,
      count: params.pagination?.count,
      offset: params.pagination?.offset,
    });
  },
  examplePerform: async () => listCustomersExamplePayload,
  inputs: listCustomersInputs,
});

export default listCustomers;
