import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { listCustomersDataSourceExamplePayload } from "../examplePayloads";
import { listCustomersInputs } from "../inputs/dataSources";
import type { Customer, MultipleItemsResponse } from "../types";
import { toSortedPicklist } from "../utils";

export const listCustomers = dataSource({
  display: {
    label: "Select Customers",
    description: "A picklist of customer objects in the Business Central organization.",
  },
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<Customer[]>>(
      `/companies(${companyId})/customers`,
    );

    return {
      result: toSortedPicklist(data.value, (customer) => ({
        key: customer.id,
        label: customer.displayName,
      })),
    };
  },
  inputs: listCustomersInputs,
  dataSourceType: "picklist",
  examplePayload: listCustomersDataSourceExamplePayload,
});
