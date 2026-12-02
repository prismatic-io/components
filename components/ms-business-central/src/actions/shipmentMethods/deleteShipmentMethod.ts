import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deleteShipmentMethodExamplePayload } from "../../examplePayloads";
import { deleteShipmentMethodInputs } from "../../inputs";
import { deleteShipmentMethodOutputSchema } from "../../outputSchemas";
import type { ShipmentMethod } from "../../types";

export const deleteShipmentMethod = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: deleteShipmentMethodOutputSchema }),
  display: {
    label: "Delete Shipment Method",
    description: "Deletes a shipment method object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, companyId, shipmentMethodId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    await client.delete<ShipmentMethod>(
      `/companies(${companyId})/shipmentMethods(${shipmentMethodId})`,
    );

    return {
      data: {
        success: true,
        id: shipmentMethodId,
        message: "Shipment method deleted successfully",
      },
    };
  },
  examplePerform: async () => deleteShipmentMethodExamplePayload,
  inputs: deleteShipmentMethodInputs,
  examplePayload: deleteShipmentMethodExamplePayload,
});
