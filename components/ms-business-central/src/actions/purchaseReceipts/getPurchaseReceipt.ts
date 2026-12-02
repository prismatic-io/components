import { action, outputSchema } from "@prismatic-io/spectral";
import { getPurchaseReceiptOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getPurchaseReceiptExamplePayload as examplePayload } from "../../examplePayloads";
import { getPurchaseReceiptInputs } from "../../inputs";
import type { PurchaseReceipt } from "../../types";

export const getPurchaseReceipt = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getPurchaseReceiptOutputSchema }),
  display: {
    label: "Get Purchase Receipt",
    description: "Retrieves a purchase receipt object in the Business Central organization.",
  },
  performSafety: "safe",
  perform: async (context, { companyId, connection, purchaseReceiptId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const { data } = await client.get<PurchaseReceipt>(
      `/companies(${companyId})/purchaseReceipts(${purchaseReceiptId})`,
    );

    return { data };
  },
  inputs: getPurchaseReceiptInputs,
  examplePayload,
});
