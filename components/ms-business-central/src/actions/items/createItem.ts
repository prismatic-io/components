import { action, outputSchema } from "@prismatic-io/spectral";
import { createItemOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createItemExamplePayload } from "../../examplePayloads";
import { createItemInputs } from "../../inputs";
import type { Item } from "../../types";

export const createItem = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: createItemOutputSchema }),
  display: {
    label: "Create Item",
    description: "Creates a new item object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { companyId, number, displayName, connection }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
      number,
      displayName,
    };

    const { data } = await client.post<Item>(`/companies(${companyId})/items`, payload);

    return { data };
  },
  examplePerform: async () => createItemExamplePayload,
  inputs: createItemInputs,
  examplePayload: createItemExamplePayload,
});
