import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { postPurchaseInvoiceExamplePayload } from "../../examplePayloads";
import { postPurchaseInvoiceInputs } from "../../inputs";
import { postPurchaseInvoiceOutputSchema } from "../../outputSchemas";

export const postPurchaseInvoice = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: postPurchaseInvoiceOutputSchema }),
  display: {
    label: "Post Purchase Invoice",
    description:
      "Posts a purchase invoice in the Business Central organization. This will finalize the invoice and create ledger entries.",
  },
  inputs: postPurchaseInvoiceInputs,
  performSafety: "notAllowed",
  perform: async (context, { purchaseInvoiceId, connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    await client.post(
      `/companies(${companyId})/purchaseInvoices(${purchaseInvoiceId})/Microsoft.NAV.post`,
      {},
    );

    return {
      data: {
        success: true,
        id: purchaseInvoiceId,
        message: "Purchase invoice posted successfully",
      },
    };
  },
  examplePerform: async () => postPurchaseInvoiceExamplePayload,
  examplePayload: postPurchaseInvoiceExamplePayload,
});
