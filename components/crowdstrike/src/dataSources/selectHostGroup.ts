import { dataSource } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { selectHostGroupExamplePayload } from "../examplePayloads";
import { selectHostGroupInputs } from "../inputs";
import {
  DEVICES_COMBINED_HOST_GROUPS_V1,
  MAX_DATA_SOURCE_PAGES,
  MAX_PAGE_SIZE,
} from "../constants";
import { collectPaged } from "../utils";

interface HostGroupSummary {
  id: string;
  name: string;
  group_type?: string;
}

export const selectHostGroup = dataSource({
  display: {
    label: "Select Host Group",
    description: "Select a host group from the connected Falcon tenant.",
  },
  inputs: selectHostGroupInputs,
  dataSourceType: "picklist",
  perform: async (_context, { connection }) => {
    const client = await createClient(connection);
    const { resources } = await collectPaged<HostGroupSummary>(
      client,
      DEVICES_COMBINED_HOST_GROUPS_V1,
      { limit: MAX_PAGE_SIZE, sort: "name.asc" },
      true,
      MAX_DATA_SOURCE_PAGES,
    );

    return {
      result: resources.map((group) => ({
        label: group.group_type
          ? `${group.name} (${group.group_type})`
          : group.name,
        key: group.id,
      })),
    };
  },
  examplePayload: selectHostGroupExamplePayload,
});
