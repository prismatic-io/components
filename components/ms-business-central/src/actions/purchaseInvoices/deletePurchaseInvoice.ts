import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deletePurchaseInvoiceExamplePayload } from "../../examplePayloads";
import { deletePurchaseInvoiceInputs } from "../../inputs";
import { deletePurchaseInvoiceOutputSchema } from "../../outputSchemas";

export const deletePurchaseInvoice = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: deletePurchaseInvoiceOutputSchema }),
  display: {
    label: "Delete Purchase Invoice",
    description: "Deletes a purchase invoice object in the Business Central organization.",
  },
  inputs: deletePurchaseInvoiceInputs,
  performSafety: "notAllowed",
  perform: async (context, { purchaseInvoiceId, connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    await client.delete(`/companies(${companyId})/purchaseInvoices(${purchaseInvoiceId})`);

    return {
      data: {
        success: true,
        id: purchaseInvoiceId,
        message: "Purchase invoice deleted successfully",
      },
    };
  },
  examplePerform: async () => deletePurchaseInvoiceExamplePayload,
  examplePayload: deletePurchaseInvoiceExamplePayload,
});
