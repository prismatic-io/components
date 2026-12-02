import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deleteSalesInvoiceExamplePayload } from "../../examplePayloads";
import { deleteSalesInvoiceInputs } from "../../inputs";
import { deleteSalesInvoiceOutputSchema } from "../../outputSchemas";

export const deleteSalesInvoice = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: deleteSalesInvoiceOutputSchema }),
  display: {
    label: "Delete Sales Invoice",
    description: "Deletes a sales invoice object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { companyId, connection, salesInvoiceId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    await client.delete(`/companies(${companyId})/salesInvoices(${salesInvoiceId})`);

    return {
      data: { success: true, id: salesInvoiceId, message: "Sales invoice deleted successfully" },
    };
  },
  examplePerform: async () => deleteSalesInvoiceExamplePayload,
  inputs: deleteSalesInvoiceInputs,
  examplePayload: deleteSalesInvoiceExamplePayload,
});
