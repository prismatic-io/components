import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { listSalesOrdersDataSourceExamplePayload } from "../examplePayloads";
import { listSalesOrdersInputs } from "../inputs/dataSources";
import type { MultipleItemsResponse, SalesOrder } from "../types";
import { toSortedPicklist } from "../utils";

export const listSalesOrders = dataSource({
  display: {
    label: "Select Sales Orders",
    description: "A picklist of sales order objects in the Business Central organization.",
  },
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<SalesOrder[]>>(
      `/companies(${companyId})/salesOrders`,
    );

    return {
      result: toSortedPicklist(data.value, (so) => ({
        key: so.id,
        label: so.number,
      })),
    };
  },
  inputs: listSalesOrdersInputs,
  dataSourceType: "picklist",
  examplePayload: listSalesOrdersDataSourceExamplePayload,
});
