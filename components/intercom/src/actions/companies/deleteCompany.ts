import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteCompanyExamplePayload } from "../../examplePayloads/companies";
import { deleteCompanyInputs } from "../../inputs";
import { deleteCompanyOutputSchema } from "../../outputSchemas";

export const deleteCompany = action({
  display: {
    label: "Delete Company",
    description: "Delete an existing Company.",
  },
  inputs: deleteCompanyInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, id }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.delete(
      `/companies/${encodeURIComponent(id)}`,
    );
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteCompanyOutputSchema,
  }),
  examplePerform: async () => deleteCompanyExamplePayload,
  examplePayload: deleteCompanyExamplePayload,
});
