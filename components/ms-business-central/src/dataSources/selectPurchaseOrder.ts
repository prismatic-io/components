import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { selectPurchaseOrderExamplePayload } from "../examplePayloads";
import { selectPurchaseOrderInputs } from "../inputs/dataSources";
import type { MultipleItemsResponse, PurchaseOrder } from "../types";
import { toSortedPicklist } from "../utils";

export const selectPurchaseOrder = dataSource({
  display: {
    label: "Select Purchase Order",
    description: "A picklist of purchase orders in the Business Central organization.",
  },
  inputs: selectPurchaseOrderInputs,
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<PurchaseOrder[]>>(
      `/companies(${companyId})/purchaseOrders`,
    );

    return {
      result: toSortedPicklist(data.value, (po) => ({
        key: po.id,
        label: `${po.number} - ${po.vendorName}`,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: selectPurchaseOrderExamplePayload,
});
