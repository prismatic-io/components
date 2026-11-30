import { action, outputSchema } from "@prismatic-io/spectral";
import { deleteCartLineItemOutputSchema } from "../../../outputSchemas";
import { deleteCartLineItemExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { deleteCartLineItemInputs } from "./../../../inputs";

export const deleteCartLineItem = action({
  display: {
    label: "Delete Cart Line Item",
    description: "Delete a specific line item from a cart.",
  },
  examplePayload: deleteCartLineItemExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteCartLineItemOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    await client.delete(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/carts/${encodeURIComponent(params.cartId)}/lines/${encodeURIComponent(params.lineId)}`,
    );
    return {
      data: {
        success: true,
        id: params.lineId,
        message: "Cart line item deleted successfully",
      },
    };
  },
  examplePerform: async () => deleteCartLineItemExamplePayload,
  inputs: deleteCartLineItemInputs,
});

export default deleteCartLineItem;
