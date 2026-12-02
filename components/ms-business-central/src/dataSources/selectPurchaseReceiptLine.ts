import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { selectPurchaseReceiptLineExamplePayload } from "../examplePayloads";
import { selectPurchaseReceiptLineInputs } from "../inputs/dataSources";
import type { MultipleItemsResponse, PurchaseReceiptLine } from "../types";
import { toSortedPicklist } from "../utils";

export const selectPurchaseReceiptLine = dataSource({
  display: {
    label: "Select Purchase Receipt Line",
    description: "A picklist of purchase receipt lines in the Business Central organization.",
  },
  inputs: selectPurchaseReceiptLineInputs,
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<PurchaseReceiptLine[]>>(
      `/companies(${companyId})/purchaseReceiptLines`,
    );

    return {
      result: toSortedPicklist(data.value, (line) => ({
        key: line.id,
        label: `${line.sequence} - ${line.description}`,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: selectPurchaseReceiptLineExamplePayload,
});
