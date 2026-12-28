import { randomUUID } from "node:crypto";
import { action, outputSchema } from "@prismatic-io/spectral";
import { getShopifyGraphQlClient } from "../../../client";
import { connectInventoryLevelGqlExamplePayload as examplePayload } from "../../../examplePayloads";
import { connectInventoryLevelInputs as inputs } from "../../../inputsGql";
import { connectInventoryLevelGqlOutputSchema } from "../../../outputSchemas";
import connectInventoryLevelQuery from "../queries/inventoryLevels/ConnectInventoryLevel.gql";

export const connectInventoryLevelGql = action({
  display: {
    label: "Connect Inventory Item to Location",
    description: "Connects an existing inventory item to a location.",
  },
  performSafety: "notAllowed",
  perform: async (context, { shopifyConnection, locationId, itemId }) => {
    const client = getShopifyGraphQlClient(
      shopifyConnection,
      undefined,
      context.debug.enabled,
      context.logger,
    );
    const data: { inventoryActivate: Record<string, unknown> } = await client.request(
      connectInventoryLevelQuery,
      {
        locationId,
        inventoryItemId: itemId,
        idempotencyKey: randomUUID(),
      },
    );

    return {
      data: data.inventoryActivate,
    };
  },
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: connectInventoryLevelGqlOutputSchema,
  }),
  examplePerform: async () => examplePayload,
  examplePayload,
});
