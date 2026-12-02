import { action, outputSchema } from "@prismatic-io/spectral";
import { getSalesShipmentLinesOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getSalesShipmentLinesExamplePayload } from "../../examplePayloads";
import { getSalesShipmentLinesInputs } from "../../inputs";
import type { SalesShipmentLine } from "../../types";

export const getSalesShipmentLines = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getSalesShipmentLinesOutputSchema }),
  display: {
    label: "Get Sales Shipment Line Item",
    description: "Gets a sales shipment line object.",
  },
  performSafety: "safe",
  perform: async (context, { companyId, salesShipmentLineId, connection }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const { data } = await client.get<SalesShipmentLine>(
      `/companies(${companyId})/salesShipmentLines(${salesShipmentLineId})`,
    );

    return { data };
  },
  inputs: getSalesShipmentLinesInputs,
  examplePayload: getSalesShipmentLinesExamplePayload,
});
