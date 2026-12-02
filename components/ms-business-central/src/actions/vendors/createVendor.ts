import { action, outputSchema } from "@prismatic-io/spectral";
import { createVendorOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createVendorExamplePayload } from "../../examplePayloads";
import { createVendorInputs } from "../../inputs";
import type { Vendor } from "../../types";

export const createVendor = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: createVendorOutputSchema }),
  display: {
    label: "Create Vendor",
    description: "Creates a vendor object in Microsoft Business Central.",
  },
  inputs: createVendorInputs,
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      address,
      contactInfo,
      taxLiable,
      taxRegistrationNumber,
      blocked,
      currencyId,
      currencyCode,
      irs1099Code,
      paymentTermsId,
      paymentMethodId,
      displayName,
      connection,
      companyId,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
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
      blocked,
      currencyId,
      currencyCode,
      irs1099Code,
      paymentTermsId,
      paymentMethodId,
      displayName,
    };
    const { data } = await client.post<Vendor>(`/companies(${companyId})/vendors`, payload);

    return {
      data,
    };
  },
  examplePerform: async () => createVendorExamplePayload,
  examplePayload: createVendorExamplePayload,
});
