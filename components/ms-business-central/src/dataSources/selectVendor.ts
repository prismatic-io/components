import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { selectVendorExamplePayload } from "../examplePayloads";
import { selectVendorInputs } from "../inputs/dataSources";
import type { MultipleItemsResponse, Vendor } from "../types";
import { toSortedPicklist } from "../utils";

export const selectVendor = dataSource({
  display: {
    label: "Select Vendor",
    description: "A picklist of vendors in the Business Central organization.",
  },
  inputs: selectVendorInputs,
  perform: async (context, { connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<Vendor[]>>(
      `/companies(${companyId})/vendors`,
    );

    return {
      result: toSortedPicklist(data.value, (vendor) => ({
        key: vendor.id,
        label: vendor.displayName,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: selectVendorExamplePayload,
});
