import { action, outputSchema } from "@prismatic-io/spectral";
import { getOrderLineItemOutputSchema } from "../../../outputSchemas";
import { getOrderLineItemExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { getOrderLineItemInputs } from "../../../inputs";

export const getOrderLineItem = action({
  display: {
    label: "Get Order Line Item",
    description: "Get an order Line Item",
  },
  examplePayload: getOrderLineItemExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getOrderLineItemOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/orders/${encodeURIComponent(params.orderId)}/lines/${encodeURIComponent(params.lineId)}`,
    );
    return { data };
  },
  inputs: getOrderLineItemInputs,
});

export default getOrderLineItem;
