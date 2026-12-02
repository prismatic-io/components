import { action, outputSchema } from "@prismatic-io/spectral";
import { createPurchaseOrderLineOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createPurchaseOrderLineExamplePayload as examplePayload } from "../../examplePayloads";
import { createPurchaseOrderLineInputs } from "../../inputs";
import type { PurchaseOrderLine } from "../../types";

export const createPurchaseOrderLine = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: createPurchaseOrderLineOutputSchema }),
  display: {
    label: "Create Purchase Order Line",
    description: "Creates a purchase order line object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      companyId,
      documentId,
      itemId,
      accountId,
      lineType,
      lineObjectNumber,
      description,
      quantity,
      directUnitCost,
      additionalProperties,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
      ...additionalProperties,
      documentId,
      itemId,
      accountId,
      lineType,
      lineObjectNumber,
      description,
      quantity,
      directUnitCost,
    };

    const { data } = await client.post<PurchaseOrderLine>(
      `/companies(${companyId})/purchaseOrderLines`,
      payload,
    );

    return { data };
  },
  examplePerform: async () => examplePayload,
  inputs: createPurchaseOrderLineInputs,
  examplePayload,
});
