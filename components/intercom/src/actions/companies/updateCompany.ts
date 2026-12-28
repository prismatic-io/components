import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { updateCompanyExamplePayload } from "../../examplePayloads/companies";
import { updateCompanyInputs } from "../../inputs";
import { updateCompanyOutputSchema } from "../../outputSchemas";

export const updateCompany = action({
  display: {
    label: "Update Company",
    description: "Update an existing Company.",
  },
  inputs: updateCompanyInputs,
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
    schema: updateCompanyOutputSchema,
  }),
  examplePerform: async () => updateCompanyExamplePayload,
  examplePayload: updateCompanyExamplePayload,
});
