import { action, outputSchema } from "@prismatic-io/spectral";
import { getItemLedgerEntryOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getItemLedgerEntryExamplePayload } from "../../examplePayloads";
import { getItemLedgerEntryInputs } from "../../inputs";
import type { ItemLedgerEntry } from "../../types";

export const getItemLedgerEntry = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getItemLedgerEntryOutputSchema }),
  display: {
    label: "Get Item Ledger Entry",
    description:
      "Retrieve the properties and relationships of an item ledger entry object in the Business Central organization.",
  },
  inputs: getItemLedgerEntryInputs,
  performSafety: "safe",
  perform: async (context, { connection, itemLedgerEntryId, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const { data } = await client.get<ItemLedgerEntry>(
      `/companies(${companyId})/itemLedgerEntries(${itemLedgerEntryId})`,
    );

    return { data };
  },
  examplePayload: getItemLedgerEntryExamplePayload,
});
