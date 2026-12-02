import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { selectSalesShipmentLineExamplePayload } from "../examplePayloads";
import { selectSalesShipmentLineInputs } from "../inputs/dataSources";
import type { MultipleItemsResponse, SalesShipmentLine } from "../types";
import { toSortedPicklist } from "../utils";

export const selectSalesShipmentLine = dataSource({
  display: {
    label: "Select Sales Shipment Line",
    description: "A picklist of sales shipment line items in the Business Central organization.",
  },
  inputs: selectSalesShipmentLineInputs,
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<SalesShipmentLine[]>>(
      `/companies(${companyId})/salesShipmentLines`,
    );

    return {
      result: toSortedPicklist(data.value, (line) => ({
        key: line.id,
        label: `${line.documentNo} - ${line.description}`,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: selectSalesShipmentLineExamplePayload,
});
