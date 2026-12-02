import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { listCompaniesDataSourceExamplePayload } from "../examplePayloads";
import { listCompaniesInputs } from "../inputs/dataSources";
import type { Company, MultipleItemsResponse } from "../types";
import { toSortedPicklist } from "../utils";

export const listCompanies = dataSource({
  display: {
    label: "Select Companies",
    description: "A picklist of company objects in the Business Central organization.",
  },
  perform: async (context, { connection }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<Company[]>>(`/companies`);

    return {
      result: toSortedPicklist(data.value, (company) => ({
        key: company.id,
        label: company.name,
      })),
    };
  },
  inputs: listCompaniesInputs,
  dataSourceType: "picklist",
  examplePayload: listCompaniesDataSourceExamplePayload,
});
