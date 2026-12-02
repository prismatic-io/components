import { action, outputSchema } from "@prismatic-io/spectral";
import { getShipmentMethodOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createShipmentMethodExamplePayload } from "../../examplePayloads";
import { getShipmentMethodInputs } from "../../inputs";
import type { ShipmentMethod } from "../../types";

export const getShipmentMethod = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getShipmentMethodOutputSchema }),
  display: {
    label: "Get Shipment Method",
    description: "Retrieves a shipment method object in the Business Central organization.",
  },
  performSafety: "safe",
  perform: async (context, { connection, companyId, shipmentMethodId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const { data } = await client.get<ShipmentMethod>(
      `/companies(${companyId})/shipmentMethods(${shipmentMethodId})`,
    );

    return { data };
  },
  inputs: getShipmentMethodInputs,
  examplePayload: createShipmentMethodExamplePayload,
});
