import { action, outputSchema } from "@prismatic-io/spectral";
import { listItemsOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listItemsExamplePayload } from "../../examplePayloads";
import { paginateResults } from "ms-utils";
import { listItemsInputs } from "../../inputs";

export const listItems = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listItemsOutputSchema }),
  display: {
    label: "List Items",
    description: "List all item objects from the Business Central organization.",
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

    return await paginateResults<(typeof listItemsExamplePayload)["data"]["value"][number]>({
      client,
      endpoint: `/companies(${companyId})/items`,
      params,
      fetchAll,
      pageSize: odataQueryParams?.$top,
    });
  },
  examplePerform: async () => listItemsExamplePayload,
  inputs: listItemsInputs,
  examplePayload: listItemsExamplePayload,
});
