import { action, outputSchema } from "@prismatic-io/spectral";
import { getPurchaseReceiptLineOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getPurchaseReceiptLineExamplePayload as examplePayload } from "../../examplePayloads";
import { getPurchaseReceiptLineInputs } from "../../inputs";
import type { PurchaseReceiptLine } from "../../types";

export const getPurchaseReceiptLine = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getPurchaseReceiptLineOutputSchema }),
  display: {
    label: "Get Purchase Receipt Line",
    description: "Retrieves a purchase receipt line object in the Business Central organization.",
  },
  performSafety: "safe",
  perform: async (context, { companyId, connection, purchaseReceiptLineId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const { data } = await client.get<PurchaseReceiptLine>(
      `/companies(${companyId})/purchaseReceiptLines(${purchaseReceiptLineId})`,
    );

    return { data };
  },
  inputs: getPurchaseReceiptLineInputs,
  examplePayload,
});
