import { action, outputSchema } from "@prismatic-io/spectral";
import { createPurchaseInvoiceOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createPurchaseInvoiceExamplePayload } from "../../examplePayloads";
import { createPurchaseInvoiceInputs } from "../../inputs";
import type { PurchaseInvoice } from "../../types";

export const createPurchaseInvoice = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: createPurchaseInvoiceOutputSchema }),
  display: {
    label: "Create Purchase Invoice",
    description: "Creates a purchase invoice object in Microsoft Business Central.",
  },
  inputs: createPurchaseInvoiceInputs,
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
      connection,
      companyId,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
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
    };
    const { data } = await client.post<PurchaseInvoice>(
      `/companies(${companyId})/purchaseInvoices`,
      payload,
    );

    return {
      data,
    };
  },
  examplePerform: async () => createPurchaseInvoiceExamplePayload,
  examplePayload: createPurchaseInvoiceExamplePayload,
});
