import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { selectGeneralLedgerEntryExamplePayload } from "../examplePayloads";
import { selectGeneralLedgerEntryInputs } from "../inputs/dataSources";
import type { GeneralLedgerEntry, MultipleItemsResponse } from "../types";
import { toSortedPicklist } from "../utils";

export const selectGeneralLedgerEntry = dataSource({
  display: {
    label: "Select General Ledger Entry",
    description: "A picklist of general ledger entries in the Business Central organization.",
  },
  inputs: selectGeneralLedgerEntryInputs,
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<GeneralLedgerEntry[]>>(
      `/companies(${companyId})/generalLedgerEntries`,
    );

    return {
      result: toSortedPicklist(data.value, (entry) => ({
        key: entry.id,
        label: `${entry.documentNumber} - ${entry.description}`,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: selectGeneralLedgerEntryExamplePayload,
});
