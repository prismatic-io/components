import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deleteSalesOrderExamplePayload } from "../../examplePayloads";
import { deleteSalesOrderInputs } from "../../inputs";
import { deleteSalesOrderOutputSchema } from "../../outputSchemas";

export const deleteSalesOrder = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: deleteSalesOrderOutputSchema }),
  display: {
    label: "Delete Sales Order",
    description: "Deletes a sales order object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { companyId, connection, salesOrderId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    await client.delete(`/companies(${companyId})/salesOrders(${salesOrderId})`);

    return {
      data: { success: true, id: salesOrderId, message: "Sales order deleted successfully" },
    };
  },
  examplePerform: async () => deleteSalesOrderExamplePayload,
  inputs: deleteSalesOrderInputs,
  examplePayload: deleteSalesOrderExamplePayload,
});
