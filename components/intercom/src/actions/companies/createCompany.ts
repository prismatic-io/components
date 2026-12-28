import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createCompanyExamplePayload } from "../../examplePayloads/companies";
import { createCompanyInputs } from "../../inputs";
import { createCompanyOutputSchema } from "../../outputSchemas";

export const createCompany = action({
  display: {
    label: "Create Company",
    description: "Create a new Company.",
  },
  inputs: createCompanyInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, companyDetails, ...fields }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.post("/companies", {
      ...fields,
      ...companyDetails,
    });
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createCompanyOutputSchema,
  }),
  examplePerform: async () => createCompanyExamplePayload,
  examplePayload: createCompanyExamplePayload,
});
