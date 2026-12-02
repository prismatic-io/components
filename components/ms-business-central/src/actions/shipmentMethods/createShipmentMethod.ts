import { action, outputSchema } from "@prismatic-io/spectral";
import { createShipmentMethodOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createShipmentMethodExamplePayload } from "../../examplePayloads";
import { createShipmentMethodInputs } from "../../inputs";
import type { ShipmentMethod } from "../../types";

export const createShipmentMethod = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: createShipmentMethodOutputSchema }),
  display: {
    label: "Create Shipment Method",
    description: "Create a new shipment method.",
  },
  performSafety: "notAllowed",
  perform: async (context, { shipmentMethodName, shipmentCode, connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
      code: shipmentCode,
      displayName: shipmentMethodName,
    };

    const { data } = await client.post<ShipmentMethod>(
      `/companies(${companyId})/shipmentMethods`,
      payload,
    );

    return { data };
  },
  examplePerform: async () => createShipmentMethodExamplePayload,
  inputs: createShipmentMethodInputs,
  examplePayload: createShipmentMethodExamplePayload,
});
