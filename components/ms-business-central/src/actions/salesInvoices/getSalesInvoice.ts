import { action, outputSchema } from "@prismatic-io/spectral";
import { getSalesInvoiceOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getSalesInvoiceExamplePayload } from "../../examplePayloads";
import { getSalesInvoiceInputs } from "../../inputs";
import type { SalesInvoice } from "../../types";

export const getSalesInvoice = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getSalesInvoiceOutputSchema }),
  display: {
    label: "Get Sales Invoice",
    description: "Retrieves a sales invoice object in the Business Central organization.",
  },
  performSafety: "safe",
  perform: async (context, { companyId, connection, salesInvoiceId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const { data } = await client.get<SalesInvoice>(
      `/companies(${companyId})/salesInvoices(${salesInvoiceId})`,
    );

    return { data };
  },
  inputs: getSalesInvoiceInputs,
  examplePayload: getSalesInvoiceExamplePayload,
});
