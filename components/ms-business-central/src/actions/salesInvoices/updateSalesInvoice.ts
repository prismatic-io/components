import { action, outputSchema } from "@prismatic-io/spectral";
import { updateSalesInvoiceOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { IF_MATCH_ANY } from "../../constants";
import { updateSalesInvoiceExamplePayload } from "../../examplePayloads";
import { updateSalesInvoiceInputs } from "../../inputs";
import type { SalesInvoice } from "../../types";

export const updateSalesInvoice = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: updateSalesInvoiceOutputSchema }),
  display: {
    label: "Update Sales Invoice",
    description: "Updates a sales invoice object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      additionalProperties,

      email,
      sellToAddressLine1,
      shipToAddressLine1,
      shipToName,
      customerNumber,
      billToCustomerId,
      currencyCode,
      customerId,
      companyId,
      connection,
      salesInvoiceId,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
      ...additionalProperties,
      email,
      sellToAddressLine1,
      shipToAddressLine1,
      shipToName,
      customerNumber,
      billToCustomerId,
      currencyCode,
      customerId,
    };

    const { data } = await client.patch<SalesInvoice>(
      `/companies(${companyId})/salesInvoices(${salesInvoiceId})`,
      payload,
      {
        headers: IF_MATCH_ANY,
      },
    );

    return { data };
  },
  examplePerform: async () => updateSalesInvoiceExamplePayload,
  inputs: updateSalesInvoiceInputs,
  examplePayload: updateSalesInvoiceExamplePayload,
});
