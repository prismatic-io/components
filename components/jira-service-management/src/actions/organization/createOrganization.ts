import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createOrganizationExamplePayload } from "../../examplePayloads";
import { createOrganizationInputs } from "../../inputs";
import { createOrganizationOutputSchema } from "../../outputSchemas";

export const createOrganization = action({
  display: {
    label: "Create Organization",
    description: "Creates a new organization.",
  },
  inputs: createOrganizationInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createOrganizationOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, { connection, organizationName }) => {
    const { client } = await createClient(connection, context.debug.enabled);
    const { data } = await client.post("/organization", {
      name: organizationName,
    });
    return { data };
  },
  examplePerform: async (_context, { organizationName }) => ({
    data: {
      ...createOrganizationExamplePayload.data,
      name: organizationName,
    },
  }),
  examplePayload: createOrganizationExamplePayload,
});
