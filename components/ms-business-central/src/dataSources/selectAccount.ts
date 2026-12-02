import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { selectAccountExamplePayload } from "../examplePayloads";
import { selectAccountInputs } from "../inputs/dataSources";
import type { Account, MultipleItemsResponse } from "../types";
import { toSortedPicklist } from "../utils";

export const selectAccount = dataSource({
  display: {
    label: "Select Account",
    description: "A picklist of accounts in the Business Central organization.",
  },
  inputs: selectAccountInputs,
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<Account[]>>(
      `/companies(${companyId})/accounts`,
    );

    return {
      result: toSortedPicklist(data.value, (account) => ({
        key: account.id,
        label: `${account.number} - ${account.displayName}`,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: selectAccountExamplePayload,
});
