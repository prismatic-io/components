import { action, outputSchema } from "@prismatic-io/spectral";
import { listOrdersOutputSchema } from "../../../outputSchemas";
import { listOrdersExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { listOrdersInputs } from "../../../inputs";
import { paginatedRequest } from "../../../utils/pagination";

export const listOrders = action({
  display: {
    label: "List Orders",
    description: "List all the orders in a store",
  },
  examplePayload: listOrdersExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listOrdersOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    return paginatedRequest({
      client,
      endpoint: `/ecommerce/stores/${encodeURIComponent(params.storeId)}/orders/`,
      dataKey: "orders",
      fetchAll: params.fetchAll,
      count: params.pagination?.count,
      offset: params.pagination?.offset,
    });
  },
  examplePerform: async () => listOrdersExamplePayload,
  inputs: listOrdersInputs,
});

export default listOrders;
