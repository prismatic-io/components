import { action, outputSchema } from "@prismatic-io/spectral";
import { listPurchaseReceiptsOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listPurchaseReceiptsExamplePayload as examplePayload } from "../../examplePayloads";
import { paginateResults } from "ms-utils";
import { listPurchaseReceiptsInputs } from "../../inputs";

export const listPurchaseReceipts = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listPurchaseReceiptsOutputSchema }),
  display: {
    label: "List Purchase Receipts",
    description: "List all purchase receipt objects in the Business Central organization.",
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

    return await paginateResults<(typeof examplePayload)["data"]["value"][number]>({
      client,
      endpoint: `/companies(${companyId})/purchaseReceipts`,
      params,
      fetchAll,
      pageSize: odataQueryParams?.$top,
    });
  },
  examplePerform: async () => examplePayload,
  inputs: listPurchaseReceiptsInputs,
  examplePayload,
});
