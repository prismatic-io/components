import { action, PerformSafety } from "@prismatic-io/spectral";
import { createCrmClient } from "../../client";
import { upsertEntityExamplePayload } from "../../examplePayloads";
import { upsertEntityInputs } from "../../inputs";
import { upsertEntityOutputSchema } from "../../outputSchemas";

export const upsertEntity = action({
  display: {
    label: "Upsert Entity",
    description: "Upserts a Microsoft Dynamics 365 CRM entity record.",
  },
  examplePayload: upsertEntityExamplePayload,
  outputSchema: upsertEntityOutputSchema,
  perform: async (context, { entityType, entityId, dynamicValues, fieldValues, connection }) => {
    const client = await createCrmClient(connection, context.debug.enabled);

    const payloadValues = { ...dynamicValues, ...fieldValues };
    const result = await client.upsert({
      key: entityId,
      collection: entityType,
      data: payloadValues,
      returnRepresentation: true,
    });

    return { data: result };
  },
  inputs: upsertEntityInputs,
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async () => upsertEntityExamplePayload,
});
