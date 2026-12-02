import { action, outputSchema } from "@prismatic-io/spectral";
import { listSalesOrdersOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listSalesOrdersExamplePayload } from "../../examplePayloads";
import { paginateResults } from "ms-utils";
import { listSalesOrdersInputs } from "../../inputs";

export const listSalesOrders = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listSalesOrdersOutputSchema }),
  display: {
    label: "List Sales Orders",
    description: "List all sales order objects in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { companyId, connection, fetchAll, odataQueryParams }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const params = {
      $orderBy: odataQueryParams?.$orderBy,
      $format: odataQueryParams?.$format,
      $expand: odataQueryParams?.$expand,
      $count: odataQueryParams?.$count,
      $filter: odataQueryParams?.$filter,
      $skipToken: odataQueryParams?.$skipToken,
      $skip: odataQueryParams?.$skip,
      $search: odataQueryParams?.$search,
      $select: odataQueryParams?.$select,
    };

    return await paginateResults<(typeof listSalesOrdersExamplePayload)["data"]["value"][number]>({
      client,
      endpoint: `/companies(${companyId})/salesOrders`,
      params,
      fetchAll,
      pageSize: odataQueryParams?.$top,
    });
  },
  examplePerform: async () => listSalesOrdersExamplePayload,
  inputs: listSalesOrdersInputs,
  examplePayload: listSalesOrdersExamplePayload,
});
