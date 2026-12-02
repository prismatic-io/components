import { action, outputSchema } from "@prismatic-io/spectral";
import { listAccountsOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listAccountsExamplePayload } from "../../examplePayloads";
import { listAccountsInputs } from "../../inputs";
import type { Account, MultipleItemsResponse } from "../../types";

export const listAccounts = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listAccountsOutputSchema }),
  display: {
    label: "List Accounts",
    description:
      "Retrieve the properties and relationships of all account objects in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, companyId, odataQueryParams }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const params = {
      $search: odataQueryParams?.$search,
      $top: odataQueryParams?.$top,
      $skip: odataQueryParams?.$skip,
      $skipToken: odataQueryParams?.$skipToken,
      $select: odataQueryParams?.$select,
      $orderBy: odataQueryParams?.$orderBy,
      $format: odataQueryParams?.$format,
      $expand: odataQueryParams?.$expand,
      $count: odataQueryParams?.$count,
      $filter: odataQueryParams?.$filter,
    };

    const { data } = await client.get<MultipleItemsResponse<Account[]>>(
      `/companies(${companyId})/accounts`,
      {
        params,
      },
    );

    return { data };
  },
  examplePerform: async () => listAccountsExamplePayload,
  inputs: listAccountsInputs,
  examplePayload: listAccountsExamplePayload,
});
