import { action, outputSchema } from "@prismatic-io/spectral";
import { getGeneralLedgerEntryOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getGeneralLedgerEntryExamplePayload } from "../../examplePayloads";
import { getGeneralLedgerEntryInputs } from "../../inputs";
import type { GeneralLedgerEntry } from "../../types";

export const getGeneralLedgerEntry = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getGeneralLedgerEntryOutputSchema }),
  display: {
    label: "Get General Ledger Entry",
    description:
      "Retrieve the properties and relationships of a general ledger entry object in the Business Central organization.",
  },
  inputs: getGeneralLedgerEntryInputs,
  performSafety: "safe",
  perform: async (context, { connection, generalLedgerEntryId, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const { data } = await client.get<GeneralLedgerEntry>(
      `/companies(${companyId})/generalLedgerEntries(${generalLedgerEntryId})`,
    );

    return { data };
  },
  examplePayload: getGeneralLedgerEntryExamplePayload,
});
