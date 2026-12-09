import { action, outputSchema, util } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteOrganizationExamplePayload } from "../../examplePayloads";
import { deleteOrganizationInputs } from "../../inputs";
import { deleteOrganizationOutputSchema } from "../../outputSchemas";

export const deleteOrganization = action({
  display: {
    label: "Delete Organization",
    description: "Deletes an organization by ID.",
  },
  inputs: deleteOrganizationInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteOrganizationOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, { connection, organizationId }) => {
    const { client } = await createClient(connection, context.debug.enabled);
    await client.delete(`/organization/${organizationId}`, {
      headers: { "Content-Type": "application/json" },
    });
    return {
      data: {
        success: true,
        id: util.types.toString(organizationId),
        message: "Organization deleted successfully",
      },
    };
  },
  examplePerform: async (_context, { organizationId }) => ({
    data: {
      ...deleteOrganizationExamplePayload.data,
      id: util.types.toString(organizationId),
    },
  }),
  examplePayload: deleteOrganizationExamplePayload,
});
