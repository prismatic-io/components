import { action, outputSchema } from "@prismatic-io/spectral";
import { createCustomerOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createCustomerExamplePayload } from "../../examplePayloads";
import { createCustomerInputs } from "../../inputs";
import type { Customer } from "../../types";

export const createCustomer = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: createCustomerOutputSchema }),
  display: {
    label: "Create Customer",
    description: "Creates a customer object in Microsoft Business Central.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      addressLine1,
      addressLine2,
      city,
      state,
      country,
      postalCode,
      phoneNumber,
      email,
      website,
      taxLiable,
      taxAreaId,
      taxRegistrationNumber,
      type,
      blocked,

      shipmentMethodId,
      paymentMethodId,
      currencyCode,
      paymentTermsId,
      currencyId,
      displayName,
      connection,
      companyId,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
      addressLine1,
      addressLine2,
      city,
      state,
      country,
      postalCode,
      phoneNumber,
      email,
      website,
      taxLiable,
      taxAreaId,
      taxRegistrationNumber,
      type,
      blocked,
      shipmentMethodId,
      paymentMethodId,
      currencyCode,
      paymentTermsId,
      currencyId,
      displayName,
    };
    const { data } = await client.post<Customer>(`/companies(${companyId})/customers`, payload);

    return {
      data,
    };
  },
  examplePerform: async () => createCustomerExamplePayload,
  inputs: createCustomerInputs,
  examplePayload: createCustomerExamplePayload,
});
