import { action, outputSchema } from "@prismatic-io/spectral";
import { createSalesInvoiceOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createSalesInvoiceExamplePayload } from "../../examplePayloads";
import { createSalesInvoiceInputs } from "../../inputs";
import type { SalesInvoice } from "../../types";

export const createSalesInvoice = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: createSalesInvoiceOutputSchema }),
  display: {
    label: "Create Sales Invoice",
    description: "Creates a sales invoice object in the Business Central organization.",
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

    const { data } = await client.post<SalesInvoice>(
      `/companies(${companyId})/salesInvoices`,
      payload,
    );

    return { data };
  },
  examplePerform: async () => createSalesInvoiceExamplePayload,
  inputs: createSalesInvoiceInputs,
  examplePayload: createSalesInvoiceExamplePayload,
});
