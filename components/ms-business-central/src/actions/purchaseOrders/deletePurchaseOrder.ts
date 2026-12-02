import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deletePurchaseOrderExamplePayload } from "../../examplePayloads";
import { deletePurchaseOrderInputs } from "../../inputs";
import { deletePurchaseOrderOutputSchema } from "../../outputSchemas";

export const deletePurchaseOrder = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: deletePurchaseOrderOutputSchema }),
  display: {
    label: "Delete Purchase Order",
    description: "Deletes a purchase order object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { companyId, connection, purchaseOrderId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    await client.delete(`/companies(${companyId})/purchaseOrders(${purchaseOrderId})`);

    return {
      data: { success: true, id: purchaseOrderId, message: "Purchase order deleted successfully" },
    };
  },
  examplePerform: async () => deletePurchaseOrderExamplePayload,
  inputs: deletePurchaseOrderInputs,
  examplePayload: deletePurchaseOrderExamplePayload,
});
