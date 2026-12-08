import { action, PerformSafety } from "@prismatic-io/spectral";
import { createCrmClient } from "../../client";
import { updateAttributeExamplePayload } from "../../examplePayloads";
import { updateAttributeInputs } from "../../inputs";
import { updateAttributeOutputSchema } from "../../outputSchemas";

export const updateAttribute = action({
  display: {
    label: "Update Attribute",
    description: "Updates an existing CRM attribute on an entity.",
  },
  inputs: updateAttributeInputs,
  examplePayload: updateAttributeExamplePayload,
  outputSchema: updateAttributeOutputSchema,
  perform: async (context, params) => {
    const client = await createCrmClient(params.connection, context.debug.enabled);

    const updated = await client.updateAttribute({
      entityKey: params.entityId,
      data: params.attributeBody,
    });
    if (updated === false) {
      throw new Error("The attribute was not updated: Dataverse answered 412 Precondition Failed.");
    }

    const { MetadataId } = params.attributeBody as { MetadataId: string };

    return {
      data: {
        success: true,
        id: MetadataId,
        message: "Attribute updated successfully",
      },
    };
  },
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async () => updateAttributeExamplePayload,
});
