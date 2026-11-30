import { action, outputSchema } from "@prismatic-io/spectral";
import { getCartLineItemOutputSchema } from "../../../outputSchemas";
import { getCartLineItemExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { getCartLineItemInputs } from "./../../../inputs";

export const getCartLineItem = action({
  display: {
    label: "Get Cart Line Item",
    description: "Get information about a cart's specific line item",
  },
  examplePayload: getCartLineItemExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getCartLineItemOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/carts/${encodeURIComponent(params.cartId)}/lines/${encodeURIComponent(params.lineId)}`,
    );
    return { data };
  },
  inputs: getCartLineItemInputs,
});

export default getCartLineItem;
