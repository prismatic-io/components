import { action, outputSchema } from "@prismatic-io/spectral";
import { getCompanyInformationOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getCompanyInformationExamplePayload } from "../../examplePayloads";
import { getCompanyInformationInputs } from "../../inputs";
import type { CompanyInformation } from "../../types";

export const getCompanyInformation = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getCompanyInformationOutputSchema }),
  display: {
    label: "Get Company Information",
    description: "Get information about a company in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { companyId, connection }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const { data } = await client.get<CompanyInformation>(
      `/companies(${companyId})/companyInformation`,
    );

    return { data };
  },
  examplePerform: async () => getCompanyInformationExamplePayload,
  inputs: getCompanyInformationInputs,
  examplePayload: getCompanyInformationExamplePayload,
});
