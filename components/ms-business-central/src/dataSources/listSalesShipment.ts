import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { listSalesShipmentExamplePayload } from "../examplePayloads";
import { listSalesShipmentInputs } from "../inputs/dataSources";
import type { MultipleItemsResponse, SaleShipment } from "../types";
import { toSortedPicklist } from "../utils";

export const listSalesShipment = dataSource({
  display: {
    label: "Select Sales Shipments",
    description: "A picklist of sales shipment objects in the Business Central organization.",
  },
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<SaleShipment[]>>(
      `/companies(${companyId})/salesShipments`,
    );

    return {
      result: toSortedPicklist(data.value, (ss) => ({
        key: ss.id,
        label: ss.number,
      })),
    };
  },
  inputs: listSalesShipmentInputs,
  dataSourceType: "picklist",
  examplePayload: listSalesShipmentExamplePayload,
});
