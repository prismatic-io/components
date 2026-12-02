import { action, outputSchema } from "@prismatic-io/spectral";
import { getVendorOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getVendorExamplePayload } from "../../examplePayloads";
import { getVendorInputs } from "../../inputs";
import type { Vendor } from "../../types";

export const getVendor = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getVendorOutputSchema }),
  display: {
    label: "Get Vendor",
    description:
      "Retrieve the properties and relationships of a vendor object in the Business Central organization.",
  },
  inputs: getVendorInputs,
  performSafety: "safe",
  perform: async (context, { connection, vendorId, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const { data } = await client.get<Vendor>(`/companies(${companyId})/vendors(${vendorId})`);

    return { data };
  },
  examplePayload: getVendorExamplePayload,
});
