import { action, outputSchema } from "@prismatic-io/spectral";
import { getItemOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createItemExamplePayload } from "../../examplePayloads";
import { getItemInputs } from "../../inputs";
import type { Item } from "../../types";

export const getItem = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getItemOutputSchema }),
  display: {
    label: "Get Item",
    description: "Retrieves an item object from the Business Central organization.",
  },
  performSafety: "safe",
  perform: async (context, { companyId, itemId, connection }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const { data } = await client.get<Item>(`/companies(${companyId})/items(${itemId})`);

    return { data };
  },
  inputs: getItemInputs,
  examplePayload: createItemExamplePayload,
});
