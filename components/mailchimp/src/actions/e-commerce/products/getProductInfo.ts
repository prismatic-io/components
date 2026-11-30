import { action, outputSchema } from "@prismatic-io/spectral";
import { getProductInfoOutputSchema } from "../../../outputSchemas";
import { getProductInfoExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { getProductInfoInputs } from "./../../../inputs";

export const getProductInfo = action({
  display: {
    label: "Get Product",
    description: "Get information about a specific product",
  },
  examplePayload: getProductInfoExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getProductInfoOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/products/${encodeURIComponent(params.productId)}`,
    );
    return { data };
  },
  inputs: getProductInfoInputs,
});

export default getProductInfo;
