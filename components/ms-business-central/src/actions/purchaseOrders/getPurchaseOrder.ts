import { action, outputSchema } from "@prismatic-io/spectral";
import { getPurchaseOrderOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getPurchaseOrderExamplePayload as examplePayload } from "../../examplePayloads";
import { getPurchaseOrderInputs } from "../../inputs";
import type { PurchaseOrder } from "../../types";

export const getPurchaseOrder = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getPurchaseOrderOutputSchema }),
  display: {
    label: "Get Purchase Order",
    description: "Retrieves a purchase order object in the Business Central organization.",
  },
  performSafety: "safe",
  perform: async (context, { companyId, connection, purchaseOrderId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const { data } = await client.get<PurchaseOrder>(
      `/companies(${companyId})/purchaseOrders(${purchaseOrderId})`,
    );

    return { data };
  },
  inputs: getPurchaseOrderInputs,
  examplePayload,
});
