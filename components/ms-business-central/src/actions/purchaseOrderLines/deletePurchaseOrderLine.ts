import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deletePurchaseOrderLineExamplePayload } from "../../examplePayloads";
import { deletePurchaseOrderLineInputs } from "../../inputs";
import { deletePurchaseOrderLineOutputSchema } from "../../outputSchemas";

export const deletePurchaseOrderLine = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: deletePurchaseOrderLineOutputSchema }),
  display: {
    label: "Delete Purchase Order Line",
    description: "Deletes a purchase order line object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { companyId, connection, purchaseOrderLineId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    await client.delete(`/companies(${companyId})/purchaseOrderLines(${purchaseOrderLineId})`);

    return {
      data: {
        success: true,
        id: purchaseOrderLineId,
        message: "Purchase order line deleted successfully",
      },
    };
  },
  examplePerform: async () => deletePurchaseOrderLineExamplePayload,
  inputs: deletePurchaseOrderLineInputs,
  examplePayload: deletePurchaseOrderLineExamplePayload,
});
