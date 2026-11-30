import { action, outputSchema } from "@prismatic-io/spectral";
import { deleteOrderOutputSchema } from "../../../outputSchemas";
import { deleteOrderExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { deleteOrderInputs } from "../../../inputs";

export const deleteOrder = action({
  display: {
    label: "Delete Order",
    description: "Delete an order",
  },
  examplePayload: deleteOrderExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteOrderOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    await client.delete(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/orders/${encodeURIComponent(params.orderId)}`,
    );
    return {
      data: {
        success: true,
        id: params.orderId,
        message: "Order deleted successfully",
      },
    };
  },
  examplePerform: async () => deleteOrderExamplePayload,
  inputs: deleteOrderInputs,
});

export default deleteOrder;
