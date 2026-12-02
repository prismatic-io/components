import { action, outputSchema } from "@prismatic-io/spectral";
import { updateVendorOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { IF_MATCH_ANY } from "../../constants";
import { updateVendorExamplePayload } from "../../examplePayloads";
import { updateVendorInputs } from "../../inputs";
import type { Vendor } from "../../types";

export const updateVendor = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: updateVendorOutputSchema }),
  display: {
    label: "Update Vendor",
    description: "Update a vendor object in the Business Central organization.",
  },
  inputs: updateVendorInputs,
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      address,
      contactInfo,
      taxLiable,
      taxRegistrationNumber,
      vendorId,
      companyId,
      connection,
      displayName,
      currencyCode,
      currencyId,
      paymentTermsId,
      paymentMethodId,
      blocked,
      irs1099Code,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const { data } = await client.patch<Vendor>(
      `/companies(${companyId})/vendors(${vendorId})`,
      {
        addressLine1: address?.addressLine1,
        addressLine2: address?.addressLine2,
        city: address?.city,
        state: address?.state,
        country: address?.country,
        postalCode: address?.postalCode,
        phoneNumber: contactInfo?.phoneNumber,
        email: contactInfo?.email,
        website: contactInfo?.website,
        taxLiable,
        taxRegistrationNumber,
        displayName,
        currencyCode,
        currencyId,
        paymentTermsId,
        paymentMethodId,
        blocked,
        irs1099Code,
      },
      {
        headers: IF_MATCH_ANY,
      },
    );

    return { data };
  },
  examplePerform: async () => updateVendorExamplePayload,
  examplePayload: updateVendorExamplePayload,
});
