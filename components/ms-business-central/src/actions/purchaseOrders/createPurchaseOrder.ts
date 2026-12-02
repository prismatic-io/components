import { action, outputSchema } from "@prismatic-io/spectral";
import { createPurchaseOrderOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createPurchaseOrderExamplePayload as examplePayload } from "../../examplePayloads";
import { createPurchaseOrderInputs } from "../../inputs";
import type { PurchaseOrder } from "../../types";

export const createPurchaseOrder = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: createPurchaseOrderOutputSchema }),
  display: {
    label: "Create Purchase Order",
    description: "Creates a purchase order object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      shipToAddressLine1,
      shipToName,
      currencyCode,
      companyId,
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

    const { data } = await client.post<PurchaseOrder>(
      `/companies(${companyId})/purchaseOrders`,
      payload,
    );

    return { data };
  },
  examplePerform: async () => examplePayload,
  inputs: createPurchaseOrderInputs,
  examplePayload,
});
