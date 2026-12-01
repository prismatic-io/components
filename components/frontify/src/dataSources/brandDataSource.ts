import { dataSource } from "@prismatic-io/spectral";
import { listBrandsQuery } from "../actions/brands/listBrands";
import { createClient } from "../client";
import { brandDataSourceInputs } from "../inputs/dataSources";
import type { ListBrandsResponse } from "../types";

export const brandDataSource = dataSource({
  display: {
    label: "Select Brand",
    description: "Select a Brand belonging to the current Account.",
  },
  perform: async (_context, { connection }) => {
    const response: ListBrandsResponse = await createClient({
      connection,
      debug: false,
    }).request(listBrandsQuery);
    const result = response.brands.map((brand) => {
      return {
        key: brand.id,
        label: brand.name,
      };
    });

    return {
      result,
    };
  },
  inputs: brandDataSourceInputs,
  dataSourceType: "picklist",
});
