import { action, outputSchema } from "@prismatic-io/spectral";
import { listCartLineItemOutputSchema } from "../../../outputSchemas";
import { listCartLineItemExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { listCartLineItemInputs } from "../../../inputs";
import { paginatedRequest } from "../../../utils/pagination";

export const listCartLineItem = action({
  display: {
    label: "List Cart Line Items",
    description: "Get information about a cart's line items.",
  },
  examplePayload: listCartLineItemExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listCartLineItemOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    return paginatedRequest({
      client,
      endpoint: `/ecommerce/stores/${encodeURIComponent(params.storeId)}/carts/${encodeURIComponent(params.cartId)}/lines`,
      dataKey: "lines",
      fetchAll: params.fetchAll,
      count: params.pagination?.count,
      offset: params.pagination?.offset,
    });
  },
  examplePerform: async () => listCartLineItemExamplePayload,
  inputs: listCartLineItemInputs,
});

export default listCartLineItem;
