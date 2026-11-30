import { action, outputSchema } from "@prismatic-io/spectral";
import { deleteProductOutputSchema } from "../../../outputSchemas";
import { deleteProductExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { deleteProductInputs } from "./../../../inputs";

export const deleteProduct = action({
  display: {
    label: "Delete Product",
    description: "Delete a product from a store",
  },
  examplePayload: deleteProductExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteProductOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    await client.delete(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/products/${encodeURIComponent(params.productId)}`,
    );
    return {
      data: {
        success: true,
        id: params.productId,
        message: "Product deleted successfully",
      },
    };
  },
  examplePerform: async () => deleteProductExamplePayload,
  inputs: deleteProductInputs,
});

export default deleteProduct;
