import { action, outputSchema } from "@prismatic-io/spectral";
import { updatePurchaseInvoiceOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { IF_MATCH_ANY } from "../../constants";
import { updatePurchaseInvoiceExamplePayload } from "../../examplePayloads";
import { updatePurchaseInvoiceInputs } from "../../inputs";
import type { PurchaseInvoice } from "../../types";

export const updatePurchaseInvoice = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: updatePurchaseInvoiceOutputSchema }),
  display: {
    label: "Update Purchase Invoice",
    description: "Update a purchase invoice object in the Business Central organization.",
  },
  inputs: updatePurchaseInvoiceInputs,
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      vendorId,
      vendorNumber,
      invoiceDates,
      vendorInvoiceNumber,
      payToVendorId,
      payToVendorNumber,
      shipToName,
      shipToContact,
      buyFromAddress,
      currencyId,
      currencyCode,
      pricesIncludeTax,
      discountAmount,
      purchaseInvoiceId,
      companyId,
      connection,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const { data } = await client.patch<PurchaseInvoice>(
      `/companies(${companyId})/purchaseInvoices(${purchaseInvoiceId})`,
      {
        vendorId,
        vendorNumber,
        invoiceDate: invoiceDates?.invoiceDate,
        postingDate: invoiceDates?.postingDate,
        dueDate: invoiceDates?.dueDate,
        vendorInvoiceNumber,
        payToVendorId,
        payToVendorNumber,
        shipToName,
        shipToContact,
        buyFromAddressLine1: buyFromAddress?.buyFromAddressLine1,
        buyFromAddressLine2: buyFromAddress?.buyFromAddressLine2,
        buyFromCity: buyFromAddress?.buyFromCity,
        buyFromState: buyFromAddress?.buyFromState,
        buyFromCountry: buyFromAddress?.buyFromCountry,
        buyFromPostCode: buyFromAddress?.buyFromPostCode,
        currencyId,
        currencyCode,
        pricesIncludeTax,
        discountAmount,
      },
      {
        headers: IF_MATCH_ANY,
      },
    );

    return { data };
  },
  examplePerform: async () => updatePurchaseInvoiceExamplePayload,
  examplePayload: updatePurchaseInvoiceExamplePayload,
});
