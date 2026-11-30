import { action, outputSchema } from "@prismatic-io/spectral";
import { getCustomerInfoOutputSchema } from "../../../outputSchemas";
import { getCustomerInfoExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { getCustomerInfoInputs } from "./../../../inputs";

export const getCustomerInfo = action({
  display: {
    label: "Get Customer",
    description: "Get information about a store's specific customer",
  },
  examplePayload: getCustomerInfoExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getCustomerInfoOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/customers/${encodeURIComponent(params.customerId)}`,
    );
    return { data };
  },
  inputs: getCustomerInfoInputs,
});

export default getCustomerInfo;
