import { action, outputSchema } from "@prismatic-io/spectral";
import { getAccountOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getAccountExamplePayload } from "../../examplePayloads";
import { getAccountInputs } from "../../inputs";
import type { Account } from "../../types";

export const getAccount = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getAccountOutputSchema }),
  display: {
    label: "Get Account",
    description:
      "Retrieve the properties and relationships of an account object in Microsoft Business Central.",
  },
  performSafety: "safe",
  perform: async (context, { companyId, connection, accountId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const { data } = await client.get<Account>(`/companies(${companyId})/accounts(${accountId})`);

    return { data };
  },
  inputs: getAccountInputs,
  examplePayload: getAccountExamplePayload,
});
