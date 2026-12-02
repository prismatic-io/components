import { action, outputSchema } from "@prismatic-io/spectral";
import { updateCustomerOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { IF_MATCH_ANY } from "../../constants";
import { createCustomerExamplePayload } from "../../examplePayloads";
import { updateCustomerInputs } from "../../inputs";
import type { Customer } from "../../types";

export const updateCustomer = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: updateCustomerOutputSchema }),
  display: {
    label: "Update Customer",
    description: "Update a customer object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      address,
      contactInfo,
      taxLiable,
      taxAreaId,
      customerId,
      companyId,

      connection,
      displayName,
      currencyCode,
      paymentTermsId,
      currencyId,
      paymentMethodId,
      blocked,
      shipmentMethodId,
      customerType,
      taxRegistrationNumber,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const { data } = await client.patch<Customer>(
      `/companies(${companyId})/customers(${customerId})`,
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
        taxAreaId,
        displayName,
        currencyCode,
        paymentTermsId,
        currencyId,
        paymentMethodId,
        blocked,
        shipmentMethodId,
        type: customerType,
        taxRegistrationNumber,
      },
      {
        headers: IF_MATCH_ANY,
      },
    );

    return { data };
  },
  examplePerform: async () => createCustomerExamplePayload,
  inputs: updateCustomerInputs,
  examplePayload: createCustomerExamplePayload,
});
