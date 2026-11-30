import { action, outputSchema } from "@prismatic-io/spectral";
import { deleteCustomerOutputSchema } from "../../../outputSchemas";
import { deleteCustomerExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { deleteCustomerInputs } from "./../../../inputs";

export const deleteCustomer = action({
  display: {
    label: "Delete Customer",
    description: "Delete a customer from a store",
  },
  examplePayload: deleteCustomerExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteCustomerOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    await client.delete(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/customers/${encodeURIComponent(params.customerId)}`,
    );
    return {
      data: {
        success: true,
        id: params.customerId,
        message: "Customer deleted successfully",
      },
    };
  },
  examplePerform: async () => deleteCustomerExamplePayload,
  inputs: deleteCustomerInputs,
});

export default deleteCustomer;
