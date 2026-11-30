import { action, outputSchema } from "@prismatic-io/spectral";
import { listOrderLineItemsOutputSchema } from "../../../outputSchemas";
import { listOrderLineItemsExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { listOrderLineItemsInputs } from "../../../inputs";
import { paginatedRequest } from "../../../utils/pagination";

export const listOrderLineItems = action({
  display: {
    label: "List Order Line Items",
    description: "List Order Line items",
  },
  examplePayload: listOrderLineItemsExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listOrderLineItemsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    return paginatedRequest({
      client,
      endpoint: `/ecommerce/stores/${encodeURIComponent(params.storeId)}/orders/${encodeURIComponent(params.orderId)}/lines`,
      dataKey: "lines",
      fetchAll: params.fetchAll,
      count: params.pagination?.count,
      offset: params.pagination?.offset,
    });
  },
  examplePerform: async () => listOrderLineItemsExamplePayload,
  inputs: listOrderLineItemsInputs,
});

export default listOrderLineItems;
