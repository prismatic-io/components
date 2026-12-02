import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { selectPurchaseOrderLineExamplePayload } from "../examplePayloads";
import { selectPurchaseOrderLineInputs } from "../inputs/dataSources";
import type { MultipleItemsResponse, PurchaseOrderLine } from "../types";
import { toSortedPicklist } from "../utils";

export const selectPurchaseOrderLine = dataSource({
  display: {
    label: "Select Purchase Order Line",
    description: "A picklist of purchase order lines for the selected purchase order.",
  },
  inputs: selectPurchaseOrderLineInputs,
  perform: async (context, { connection, companyId, purchaseOrderId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<PurchaseOrderLine[]>>(
      `/companies(${companyId})/purchaseOrders(${purchaseOrderId})/purchaseOrderLines`,
    );

    return {
      result: toSortedPicklist(data.value, (line) => ({
        key: line.id,
        label: `${line.sequence} - ${line.description}`,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: selectPurchaseOrderLineExamplePayload,
});
