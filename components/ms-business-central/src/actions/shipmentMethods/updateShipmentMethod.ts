import { action, outputSchema } from "@prismatic-io/spectral";
import { updateShipmentMethodOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { IF_MATCH_ANY } from "../../constants";
import { createShipmentMethodExamplePayload } from "../../examplePayloads";
import { updateShipmentMethodInputs } from "../../inputs";
import type { ShipmentMethod } from "../../types";

export const updateShipmentMethod = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: updateShipmentMethodOutputSchema }),
  display: {
    label: "Update Shipment Method",
    description: "Update a shipment method object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    { shipmentMethodName, shipmentCode, connection, companyId, shipmentMethodId },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
      code: shipmentCode,
      displayName: shipmentMethodName,
    };

    const { data } = await client.patch<ShipmentMethod>(
      `/companies(${companyId})/shipmentMethods(${shipmentMethodId})`,
      payload,
      {
        headers: IF_MATCH_ANY,
      },
    );

    return { data };
  },
  examplePerform: async () => createShipmentMethodExamplePayload,
  inputs: updateShipmentMethodInputs,
  examplePayload: createShipmentMethodExamplePayload,
});
