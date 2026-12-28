import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { attachCompanyExamplePayload } from "../../examplePayloads/contacts";
import { attachCompanyInputs } from "../../inputs";
import { attachCompanyOutputSchema } from "../../outputSchemas";

export const attachCompany = action({
  display: {
    label: "Attach Company to Contact",
    description: "Attach Company to Contact.",
  },
  inputs: attachCompanyInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, id, companyId }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.post(
      `/contacts/${encodeURIComponent(id)}/companies`,
      {
        id: companyId,
      },
    );
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: attachCompanyOutputSchema,
  }),
  examplePerform: async () => attachCompanyExamplePayload,
  examplePayload: attachCompanyExamplePayload,
});
