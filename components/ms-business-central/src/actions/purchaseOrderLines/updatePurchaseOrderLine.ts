import { action, outputSchema } from "@prismatic-io/spectral";
import { updatePurchaseOrderLineOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { IF_MATCH_ANY } from "../../constants";
import { updatePurchaseOrderLineExamplePayload as examplePayload } from "../../examplePayloads";
import { updatePurchaseOrderLineInputs } from "../../inputs";
import type { PurchaseOrderLine } from "../../types";

export const updatePurchaseOrderLine = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: updatePurchaseOrderLineOutputSchema }),
  display: {
    label: "Update Purchase Order Line",
    description: "Updates a purchase order line object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      companyId,
      purchaseOrderLineId,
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

    const { data } = await client.patch<PurchaseOrderLine>(
      `/companies(${companyId})/purchaseOrderLines(${purchaseOrderLineId})`,
      payload,
      {
        headers: IF_MATCH_ANY,
      },
    );

    return { data };
  },
  examplePerform: async () => examplePayload,
  inputs: updatePurchaseOrderLineInputs,
  examplePayload,
});
