import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { detachCompanyExamplePayload } from "../../examplePayloads/contacts";
import { detachCompanyInputs } from "../../inputs";
import { detachCompanyOutputSchema } from "../../outputSchemas";

export const detachCompany = action({
  display: {
    label: "Detach Company from Contact",
    description: "Detach Company from Contact.",
  },
  inputs: detachCompanyInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, id, companyId }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.delete(
      `/contacts/${encodeURIComponent(id)}/companies/${encodeURIComponent(companyId)}`,
    );
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: detachCompanyOutputSchema,
  }),
  examplePerform: async () => detachCompanyExamplePayload,
  examplePayload: detachCompanyExamplePayload,
});
