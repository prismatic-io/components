import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteOrganizationPropertyExamplePayload } from "../../examplePayloads";
import { deleteOrganizationPropertyInputs } from "../../inputs";
import { deleteOrganizationPropertyOutputSchema } from "../../outputSchemas";

export const deleteOrganizationProperty = action({
  display: {
    label: "Delete Organization Property",
    description: "Removes a custom property from an organization by key.",
  },
  inputs: deleteOrganizationPropertyInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteOrganizationPropertyOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, { connection, organizationId, propertyKey }) => {
    const { client } = await createClient(connection, context.debug.enabled);
    await client.delete(
      `/organization/${organizationId}/property/${encodeURIComponent(propertyKey)}`,
      { headers: { "Content-Type": "application/json" } },
    );
    return {
      data: {
        success: true,
        id: propertyKey,
        message: "Organization property deleted successfully",
      },
    };
  },
  examplePerform: async (_context, { propertyKey }) => ({
    data: { ...deleteOrganizationPropertyExamplePayload.data, id: propertyKey },
  }),
  examplePayload: deleteOrganizationPropertyExamplePayload,
});
