import { action, outputSchema } from "@prismatic-io/spectral";
import { listPurchaseOrderLinesOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listPurchaseOrderLinesExamplePayload as examplePayload } from "../../examplePayloads";
import { paginateResults } from "ms-utils";
import { listPurchaseOrderLinesInputs } from "../../inputs";

export const listPurchaseOrderLines = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listPurchaseOrderLinesOutputSchema }),
  display: {
    label: "List Purchase Order Lines",
    description: "List all purchase order line objects in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    { companyId, purchaseOrderId, connection, fetchAll, odataQueryParams },
  ) => {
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

    return await paginateResults<(typeof examplePayload)["data"]["value"][number]>({
      client,
      endpoint: `/companies(${companyId})/purchaseOrders(${purchaseOrderId})/purchaseOrderLines`,
      params,
      fetchAll,
      pageSize: odataQueryParams?.$top,
    });
  },
  examplePerform: async () => examplePayload,
  inputs: listPurchaseOrderLinesInputs,
  examplePayload,
});
