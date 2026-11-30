import { action, outputSchema } from "@prismatic-io/spectral";
import { getCartOutputSchema } from "../../../outputSchemas";
import { getCartExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { getCartInputs } from "./../../../inputs";

export const getCart = action({
  display: {
    label: "Get Cart",
    description: "Get information about a specific cart",
  },
  examplePayload: getCartExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getCartOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/carts/${encodeURIComponent(params.cartId)}`,
    );
    return { data };
  },
  inputs: getCartInputs,
});

export default getCart;
