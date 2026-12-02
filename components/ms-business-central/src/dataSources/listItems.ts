import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { listItemsDataSourceExamplePayload } from "../examplePayloads";
import { listItemsInputs } from "../inputs/dataSources";
import type { Item, MultipleItemsResponse } from "../types";
import { toSortedPicklist } from "../utils";

export const listItems = dataSource({
  display: {
    label: "Select Items",
    description: "A picklist of item objects in the Business Central organization.",
  },
  perform: async (context, { connection, companyId, $filter }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<MultipleItemsResponse<Item[]>>(
      `/companies(${companyId})/items`,
      { params: { $select: "id,displayName", $filter } },
    );

    return {
      result: toSortedPicklist(data.value, (item) => ({
        key: item.id,
        label: item.displayName,
      })),
    };
  },
  inputs: listItemsInputs,
  dataSourceType: "picklist",
  examplePayload: listItemsDataSourceExamplePayload,
});
