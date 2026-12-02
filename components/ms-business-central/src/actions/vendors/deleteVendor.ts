import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deleteVendorExamplePayload } from "../../examplePayloads";
import { deleteVendorInputs } from "../../inputs";
import { deleteVendorOutputSchema } from "../../outputSchemas";

export const deleteVendor = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: deleteVendorOutputSchema }),
  display: {
    label: "Delete Vendor",
    description: "Deletes a vendor object in the Business Central organization.",
  },
  inputs: deleteVendorInputs,
  performSafety: "notAllowed",
  perform: async (context, { vendorId, connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    await client.delete(`/companies(${companyId})/vendors(${vendorId})`);

    return {
      data: { success: true, id: vendorId, message: "Vendor deleted successfully" },
    };
  },
  examplePerform: async () => deleteVendorExamplePayload,
  examplePayload: deleteVendorExamplePayload,
});
