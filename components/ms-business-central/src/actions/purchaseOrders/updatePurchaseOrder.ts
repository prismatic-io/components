import { action, outputSchema } from "@prismatic-io/spectral";
import { updatePurchaseOrderOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { IF_MATCH_ANY } from "../../constants";
import { updatePurchaseOrderExamplePayload as examplePayload } from "../../examplePayloads";
import { updatePurchaseOrderInputs } from "../../inputs";
import type { PurchaseOrder } from "../../types";

export const updatePurchaseOrder = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: updatePurchaseOrderOutputSchema }),
  display: {
    label: "Update Purchase Order",
    description: "Updates a purchase order object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      companyId,
      purchaseOrderId,
      shipToAddressLine1,
      shipToName,
      currencyCode,
      orderDate,
      vendorNumber,
      payToVendorId,
      payToVendorNumber,
      purchaser,
      discountAmount,
      additionalProperties,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
      ...additionalProperties,
      shipToName,
      shipToAddressLine1,
      currencyCode,
      orderDate,
      vendorNumber,
      payToVendorId,
      payToVendorNumber,
      purchaser,
      discountAmount,
    };

    const { data } = await client.patch<PurchaseOrder>(
      `/companies(${companyId})/purchaseOrders(${purchaseOrderId})`,
      payload,
      {
        headers: IF_MATCH_ANY,
      },
    );

    return { data };
  },
  examplePerform: async () => examplePayload,
  inputs: updatePurchaseOrderInputs,
  examplePayload,
});
