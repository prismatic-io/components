import { action, outputSchema } from "@prismatic-io/spectral";
import { deleteOrderLineItemOutputSchema } from "../../../outputSchemas";
import { deleteOrderLineItemExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { deleteOrderLineItemInputs } from "../../../inputs";

export const deleteOrderLineItem = action({
  display: {
    label: "Delete Order Line Item",
    description: "Delete an order Line Item",
  },
  examplePayload: deleteOrderLineItemExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteOrderLineItemOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    await client.delete(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/orders/${encodeURIComponent(params.orderId)}/lines/${encodeURIComponent(params.lineId)}`,
    );
    return {
      data: {
        success: true,
        id: params.lineId,
        message: "Order line item deleted successfully",
      },
    };
  },
  examplePerform: async () => deleteOrderLineItemExamplePayload,
  inputs: deleteOrderLineItemInputs,
});

export default deleteOrderLineItem;
