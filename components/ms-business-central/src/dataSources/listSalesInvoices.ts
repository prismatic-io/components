import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { listSalesInvoicesDataSourceExamplePayload } from "../examplePayloads";
import { listSalesInvoicesInputs } from "../inputs/dataSources";
import type { MultipleItemsResponse, SalesInvoice } from "../types";
import { toSortedPicklist } from "../utils";

export const listSalesInvoices = dataSource({
  display: {
    label: "Select Sales Invoices",
    description: "A picklist of sales invoice objects in the Business Central organization.",
  },
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<SalesInvoice[]>>(
      `/companies(${companyId})/salesInvoices`,
    );

    return {
      result: toSortedPicklist(data.value, (si) => ({
        key: si.id,
        label: si.number,
      })),
    };
  },
  inputs: listSalesInvoicesInputs,
  dataSourceType: "picklist",
  examplePayload: listSalesInvoicesDataSourceExamplePayload,
});
