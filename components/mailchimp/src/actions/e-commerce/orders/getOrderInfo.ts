import { action, outputSchema } from "@prismatic-io/spectral";
import { getOrderInfoOutputSchema } from "../../../outputSchemas";
import { getOrderInfoExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { getOrderInfoInputs } from "./../../../inputs";

export const getOrderInfo = action({
  display: {
    label: "Get Order",
    description: "Get information about a specific order",
  },
  examplePayload: getOrderInfoExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getOrderInfoOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/orders/${encodeURIComponent(params.orderId)}`,
    );
    return { data };
  },
  inputs: getOrderInfoInputs,
});

export default getOrderInfo;
