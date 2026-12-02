import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { selectPurchaseReceiptExamplePayload } from "../examplePayloads";
import { selectPurchaseReceiptInputs } from "../inputs/dataSources";
import type { MultipleItemsResponse, PurchaseReceipt } from "../types";
import { toSortedPicklist } from "../utils";

export const selectPurchaseReceipt = dataSource({
  display: {
    label: "Select Purchase Receipt",
    description: "A picklist of purchase receipts in the Business Central organization.",
  },
  inputs: selectPurchaseReceiptInputs,
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<PurchaseReceipt[]>>(
      `/companies(${companyId})/purchaseReceipts`,
    );

    return {
      result: toSortedPicklist(data.value, (pr) => ({
        key: pr.id,
        label: `${pr.number} - ${pr.vendorName}`,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: selectPurchaseReceiptExamplePayload,
});
