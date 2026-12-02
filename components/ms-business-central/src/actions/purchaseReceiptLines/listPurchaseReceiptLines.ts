import { action, outputSchema } from "@prismatic-io/spectral";
import { listPurchaseReceiptLinesOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listPurchaseReceiptLinesExamplePayload as examplePayload } from "../../examplePayloads";
import { paginateResults } from "ms-utils";
import { listPurchaseReceiptLinesInputs } from "../../inputs";

export const listPurchaseReceiptLines = action({
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listPurchaseReceiptLinesOutputSchema,
  }),
  display: {
    label: "List Purchase Receipt Lines",
    description: "List all purchase receipt line objects in the Business Central organization.",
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
      endpoint: `/companies(${companyId})/purchaseReceiptLines`,
      params,
      fetchAll,
      pageSize: odataQueryParams?.$top,
    });
  },
  examplePerform: async () => examplePayload,
  inputs: listPurchaseReceiptLinesInputs,
  examplePayload,
});
