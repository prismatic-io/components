import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getCompanyExamplePayload } from "../../examplePayloads/companies";
import { getCompanyInputs } from "../../inputs";
import { getCompanyOutputSchema } from "../../outputSchemas";

export const getCompany = action({
  display: {
    label: "Get Company",
    description: "Retrieves an existing Company.",
  },
  inputs: getCompanyInputs,
  performSafety: "safe",
  perform: async (context, { connection, id }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.get(`/companies/${encodeURIComponent(id)}`);
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getCompanyOutputSchema,
  }),
  examplePayload: getCompanyExamplePayload,
});
