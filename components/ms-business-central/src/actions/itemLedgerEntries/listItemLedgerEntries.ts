import { action, outputSchema } from "@prismatic-io/spectral";
import { listItemLedgerEntriesOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listItemLedgerEntriesExamplePayload } from "../../examplePayloads";
import { paginateResults } from "ms-utils";
import { listItemLedgerEntriesInputs } from "../../inputs";

export const listItemLedgerEntries = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listItemLedgerEntriesOutputSchema }),
  display: {
    label: "List Item Ledger Entries",
    description: "Retrieve all item ledger entries in the Business Central organization.",
  },
  inputs: listItemLedgerEntriesInputs,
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
      (typeof listItemLedgerEntriesExamplePayload)["data"]["value"][number]
    >({
      client,
      endpoint: `/companies(${companyId})/itemLedgerEntries`,
      params,
      fetchAll,
      pageSize: odataQueryParams?.$top,
    });
  },
  examplePerform: async () => listItemLedgerEntriesExamplePayload,
  examplePayload: listItemLedgerEntriesExamplePayload,
});
