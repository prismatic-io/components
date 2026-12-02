import { action, outputSchema } from "@prismatic-io/spectral";
import { getPurchaseOrderLineOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getPurchaseOrderLineExamplePayload as examplePayload } from "../../examplePayloads";
import { getPurchaseOrderLineInputs } from "../../inputs";
import type { PurchaseOrderLine } from "../../types";

export const getPurchaseOrderLine = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getPurchaseOrderLineOutputSchema }),
  display: {
    label: "Get Purchase Order Line",
    description: "Retrieves a purchase order line object in the Business Central organization.",
  },
  performSafety: "safe",
  perform: async (context, { companyId, connection, purchaseOrderLineId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const { data } = await client.get<PurchaseOrderLine>(
      `/companies(${companyId})/purchaseOrderLines(${purchaseOrderLineId})`,
    );

    return { data };
  },
  inputs: getPurchaseOrderLineInputs,
  examplePayload,
});
