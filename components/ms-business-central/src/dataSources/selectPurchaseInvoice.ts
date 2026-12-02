import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { selectPurchaseInvoiceExamplePayload } from "../examplePayloads";
import { selectPurchaseInvoiceInputs } from "../inputs/dataSources";
import type { MultipleItemsResponse, PurchaseInvoice } from "../types";
import { toSortedPicklist } from "../utils";

export const selectPurchaseInvoice = dataSource({
  display: {
    label: "Select Purchase Invoice",
    description: "A picklist of purchase invoices in the Business Central organization.",
  },
  inputs: selectPurchaseInvoiceInputs,
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<PurchaseInvoice[]>>(
      `/companies(${companyId})/purchaseInvoices`,
    );

    return {
      result: toSortedPicklist(data.value, (pi) => ({
        key: pi.id,
        label: `${pi.number} - ${pi.vendorName}`,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: selectPurchaseInvoiceExamplePayload,
});
