import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { selectItemLedgerEntryExamplePayload } from "../examplePayloads";
import { selectItemLedgerEntryInputs } from "../inputs/dataSources";
import type { ItemLedgerEntry, MultipleItemsResponse } from "../types";
import { toSortedPicklist } from "../utils";

export const selectItemLedgerEntry = dataSource({
  display: {
    label: "Select Item Ledger Entry",
    description: "A picklist of item ledger entries in the Business Central organization.",
  },
  inputs: selectItemLedgerEntryInputs,
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<ItemLedgerEntry[]>>(
      `/companies(${companyId})/itemLedgerEntries`,
    );

    return {
      result: toSortedPicklist(data.value, (entry) => ({
        key: entry.id,
        label: `${entry.documentNumber} - ${entry.description}`,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: selectItemLedgerEntryExamplePayload,
});
