import { action, outputSchema } from "@prismatic-io/spectral";
import { getSaleShipmentOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getSaleShipmentExamplePayload } from "../../examplePayloads";
import { getSaleShipmentInputs } from "../../inputs";
import type { SaleShipment } from "../../types";

export const getSaleShipment = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getSaleShipmentOutputSchema }),
  display: {
    label: "Get Sales Shipment",
    description: "Retrieves a sales shipment object from the Business Central organization.",
  },
  performSafety: "safe",
  perform: async (context, { saleShipmentId, connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const { data } = await client.get<SaleShipment>(
      `/companies(${companyId})/salesShipments(${saleShipmentId})`,
    );

    return { data };
  },
  inputs: getSaleShipmentInputs,
  examplePayload: getSaleShipmentExamplePayload,
});
