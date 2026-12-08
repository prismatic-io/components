import { action, PerformSafety } from "@prismatic-io/spectral";
import { createCrmClient } from "../../client";
import { deleteEntityExamplePayload } from "../../examplePayloads";
import { deleteEntityInputs } from "../../inputs";
import { deleteEntityOutputSchema } from "../../outputSchemas";

export const deleteEntity = action({
  display: {
    label: "Delete Entity",
    description: "Deletes the specified Microsoft Dynamics 365 CRM entity record.",
  },
  examplePayload: deleteEntityExamplePayload,
  outputSchema: deleteEntityOutputSchema,
  perform: async (context, { entityType, entityId, connection }) => {
    const client = await createCrmClient(connection, context.debug.enabled);

    await client.deleteRecord({ key: entityId, collection: entityType });
    return { data: { success: true, id: entityId, message: "Entity deleted successfully" } };
  },
  inputs: deleteEntityInputs,
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async () => deleteEntityExamplePayload,
});
