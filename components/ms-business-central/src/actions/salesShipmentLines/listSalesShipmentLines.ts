import { action, outputSchema } from "@prismatic-io/spectral";
import { listSalesShipmentLinesOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listSalesShipmentLinesExamplePayload } from "../../examplePayloads";
import { paginateResults } from "ms-utils";
import { listSalesShipmentLinesInputs } from "../../inputs";

export const listSalesShipmentLines = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listSalesShipmentLinesOutputSchema }),
  display: {
    label: "List Sales Shipment Line Items",
    description: "Lists all sales shipment line objects in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { companyId, connection, fetchAll, odataQueryParams }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const params = {
      $search: odataQueryParams?.$search,
      $skip: odataQueryParams?.$skip,
      $skipToken: odataQueryParams?.$skipToken,
      $filter: odataQueryParams?.$filter,
      $count: odataQueryParams?.$count,
      $expand: odataQueryParams?.$expand,
      $format: odataQueryParams?.$format,
      $orderBy: odataQueryParams?.$orderBy,
      $select: odataQueryParams?.$select,
    };

    return await paginateResults<
      (typeof listSalesShipmentLinesExamplePayload)["data"]["value"][number]
    >({
      client,
      endpoint: `/companies(${companyId})/salesShipmentLines`,
      params,
      fetchAll,
      pageSize: odataQueryParams?.$top,
    });
  },
  examplePerform: async () => listSalesShipmentLinesExamplePayload,
  inputs: listSalesShipmentLinesInputs,
  examplePayload: listSalesShipmentLinesExamplePayload,
});
