import { action, outputSchema } from "@prismatic-io/spectral";
import { listSaleShipmentsOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listSaleShipmentsExamplePayload } from "../../examplePayloads";
import { paginateResults } from "ms-utils";
import { listSaleShipmentsInputs } from "../../inputs";

export const listSaleShipments = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listSaleShipmentsOutputSchema }),
  display: {
    label: "List Sales Shipments",
    description: "List all sales shipment objects from the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, companyId, fetchAll, odataQueryParams }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const params = {
      $format: odataQueryParams?.$format,
      $expand: odataQueryParams?.$expand,
      $count: odataQueryParams?.$count,
      $filter: odataQueryParams?.$filter,
      $skipToken: odataQueryParams?.$skipToken,
      $skip: odataQueryParams?.$skip,
      $search: odataQueryParams?.$search,
      $select: odataQueryParams?.$select,
      $orderBy: odataQueryParams?.$orderBy,
    };

    return await paginateResults<(typeof listSaleShipmentsExamplePayload)["data"]["value"][number]>(
      {
        client,
        endpoint: `/companies(${companyId})/salesShipments`,
        params,
        fetchAll,
        pageSize: odataQueryParams?.$top,
      },
    );
  },
  examplePerform: async () => listSaleShipmentsExamplePayload,
  inputs: listSaleShipmentsInputs,
  examplePayload: listSaleShipmentsExamplePayload,
});
