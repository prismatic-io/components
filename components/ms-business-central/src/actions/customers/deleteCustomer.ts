import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deleteCustomerExamplePayload } from "../../examplePayloads";
import { deleteCustomerInputs } from "../../inputs";
import { deleteCustomerOutputSchema } from "../../outputSchemas";

export const deleteCustomer = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: deleteCustomerOutputSchema }),
  display: {
    label: "Delete Customer",
    description: "Deletes a customer object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { customerId, connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    await client.delete(`/companies(${companyId})/customers(${customerId})`);

    return {
      data: { success: true, id: customerId, message: "Customer deleted successfully" },
    };
  },
  examplePerform: async () => deleteCustomerExamplePayload,
  inputs: deleteCustomerInputs,
  examplePayload: deleteCustomerExamplePayload,
});
