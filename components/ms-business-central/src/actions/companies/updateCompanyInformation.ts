import { action, outputSchema } from "@prismatic-io/spectral";
import { updateCompanyInformationOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { IF_MATCH_ANY } from "../../constants";
import { updateCompanyInformationExamplePayload } from "../../examplePayloads";
import { updateCompanyInformationInputs } from "../../inputs";
import type { CompanyInformation } from "../../types";

export const updateCompanyInformation = action({
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateCompanyInformationOutputSchema,
  }),
  display: {
    label: "Update Company Information",
    description:
      "Update the properties of a company information object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      companyId,
      companyInformationId,
      companyIndustry,
      address,
      contactInfo,
      companyTaxRegistrationNumber,
      companyCurrencyCode,
      companyCurrentFiscalYearStartDate,
      companyDisplayName,
      connection,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
      phoneNumber: contactInfo?.companyPhoneNumber,
      faxNumber: contactInfo?.companyFaxNumber,
      industry: companyIndustry,
      city: address?.companyCity,
      country: address?.companyCountry,
      postalCode: address?.companyPostalCode,
      state: address?.companyState,
      taxRegistrationNumber: companyTaxRegistrationNumber,
      website: contactInfo?.companyWebsite,
      email: contactInfo?.companyEmail,
      currencyCode: companyCurrencyCode,
      currentFiscalYearStartDate: companyCurrentFiscalYearStartDate,
      displayName: companyDisplayName,
      addressLine1: address?.companyAddressLine1,
      addressLine2: address?.companyAddressLine2,
    };

    const { data } = await client.patch<CompanyInformation>(
      `/companies(${companyId})/companyInformation(${companyInformationId})`,
      payload,
      {
        headers: IF_MATCH_ANY,
      },
    );

    return { data };
  },
  examplePerform: async () => updateCompanyInformationExamplePayload,
  inputs: updateCompanyInformationInputs,
  examplePayload: updateCompanyInformationExamplePayload,
});
