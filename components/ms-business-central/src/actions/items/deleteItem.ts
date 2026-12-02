import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deleteItemExamplePayload } from "../../examplePayloads";
import { deleteItemInputs } from "../../inputs";
import { deleteItemOutputSchema } from "../../outputSchemas";

export const deleteItem = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: deleteItemOutputSchema }),
  display: {
    label: "Delete Item",
    description: "Deletes an item object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { companyId, itemId, connection }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    await client.delete(`/companies(${companyId})/items(${itemId})`);

    return {
      data: { success: true, id: itemId, message: "Item deleted successfully" },
    };
  },
  examplePerform: async () => deleteItemExamplePayload,
  inputs: deleteItemInputs,
  examplePayload: deleteItemExamplePayload,
});
