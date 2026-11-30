import { action, outputSchema } from "@prismatic-io/spectral";
import { listAccountOrdersOutputSchema } from "../../../outputSchemas";
import { listAccountOrdersExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { listAccountOrdersInputs } from "../../../inputs";
import { paginatedRequest } from "../../../utils/pagination";

export const listAccountOrders = action({
  display: {
    label: "List Account Orders",
    description: "Get information about an account's orders",
  },
  examplePayload: listAccountOrdersExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listAccountOrdersOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    return paginatedRequest({
      client,
      endpoint: "/ecommerce/orders",
      dataKey: "orders",
      fetchAll: params.fetchAll,
      count: params.pagination?.count,
      offset: params.pagination?.offset,
    });
  },
  examplePerform: async () => listAccountOrdersExamplePayload,
  inputs: listAccountOrdersInputs,
});

export default listAccountOrders;
