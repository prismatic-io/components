import { action, outputSchema } from "@prismatic-io/spectral";
import { deleteCartOutputSchema } from "../../../outputSchemas";
import { deleteCartExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { deleteCartInputs } from "../../../inputs";

export const deleteCart = action({
  display: {
    label: "Delete Cart",
    description: "Delete a specific cart",
  },
  examplePayload: deleteCartExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteCartOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    await client.delete(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/carts/${encodeURIComponent(params.cartId)}`,
    );
    return {
      data: {
        success: true,
        id: params.cartId,
        message: "Cart deleted successfully",
      },
    };
  },
  examplePerform: async () => deleteCartExamplePayload,
  inputs: deleteCartInputs,
});

export default deleteCart;
