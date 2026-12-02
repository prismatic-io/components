import { action, outputSchema } from "@prismatic-io/spectral";
import { getPurchaseInvoiceOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getPurchaseInvoiceExamplePayload } from "../../examplePayloads";
import { getPurchaseInvoiceInputs } from "../../inputs";
import type { PurchaseInvoice } from "../../types";

export const getPurchaseInvoice = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getPurchaseInvoiceOutputSchema }),
  display: {
    label: "Get Purchase Invoice",
    description:
      "Retrieve the properties and relationships of a purchase invoice object in the Business Central organization.",
  },
  inputs: getPurchaseInvoiceInputs,
  performSafety: "safe",
  perform: async (context, { connection, purchaseInvoiceId, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const { data } = await client.get<PurchaseInvoice>(
      `/companies(${companyId})/purchaseInvoices(${purchaseInvoiceId})`,
    );

    return { data };
  },
  examplePayload: getPurchaseInvoiceExamplePayload,
});
