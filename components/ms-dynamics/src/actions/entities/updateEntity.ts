import { action, PerformSafety } from "@prismatic-io/spectral";
import { createCrmClient } from "../../client";
import { updateEntityExamplePayload } from "../../examplePayloads";
import { updateEntityInputs } from "../../inputs";
import { updateEntityOutputSchema } from "../../outputSchemas";

export const updateEntity = action({
  display: {
    label: "Update Entity",
    description: "Updates a Microsoft Dynamics 365 CRM entity record.",
  },
  examplePayload: updateEntityExamplePayload,
  outputSchema: updateEntityOutputSchema,
  perform: async (context, { entityType, entityId, dynamicValues, fieldValues, connection }) => {
    const client = await createCrmClient(connection, context.debug.enabled);

    const payloadValues = { ...dynamicValues, ...fieldValues };
    const result = await client.update({
      key: entityId,
      collection: entityType,
      data: payloadValues,
      returnRepresentation: true,
    });
    return { data: result };
  },
  inputs: updateEntityInputs,
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async () => updateEntityExamplePayload,
});
