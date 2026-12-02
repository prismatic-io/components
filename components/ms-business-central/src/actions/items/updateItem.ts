import { action, outputSchema } from "@prismatic-io/spectral";
import { updateItemOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { IF_MATCH_ANY } from "../../constants";
import { createItemExamplePayload } from "../../examplePayloads";
import { updateItemInputs } from "../../inputs";
import type { Item } from "../../types";

export const updateItem = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: updateItemOutputSchema }),
  display: {
    label: "Update Item",
    description: "Updates an item object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      baseUnitOfMeasureCode,
      baseUnitOfMeasureId,

      pricing,
      taxGroupId,
      taxGroupCode,
      itemCategoryId,
      itemId,
      displayName,
      itemCategoryCode,
      blocked,
      gtin,
      type,
      companyId,
      connection,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
      baseUnitOfMeasureCode,
      baseUnitOfMeasureId,
      unitCost: pricing?.unitCost,
      unitPrice: pricing?.unitPrice,
      priceIncludesTax: pricing?.priceIncludesTax,
      taxGroupId,
      taxGroupCode,
      itemCategoryId,
      displayName,
      itemCategoryCode,
      blocked,
      gtin,
      type,
    };

    const { data } = await client.patch<Item>(
      `/companies(${companyId})/items(${itemId})`,
      payload,
      {
        headers: IF_MATCH_ANY,
      },
    );

    return { data };
  },
  examplePerform: async () => createItemExamplePayload,
  inputs: updateItemInputs,
  examplePayload: createItemExamplePayload,
});
