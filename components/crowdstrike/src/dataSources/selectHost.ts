import { dataSource } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { selectHostExamplePayload } from "../examplePayloads";
import { selectHostInputs } from "../inputs";
import {
  DEVICE_PAGE_CURSOR,
  DEVICES_COMBINED_DEVICES_V1,
  MAX_DATA_SOURCE_PAGES,
  MAX_PAGE_SIZE,
} from "../constants";
import { collectPagedByToken } from "../utils";

interface DeviceSummary {
  device_id: string;
  hostname?: string;
  platform_name?: string;
}

export const selectHost = dataSource({
  display: {
    label: "Select Host",
    description: "Select a host from the connected Falcon tenant.",
  },
  inputs: selectHostInputs,
  dataSourceType: "picklist",
  perform: async (_context, { connection }) => {
    const client = await createClient(connection);
    const { resources } = await collectPagedByToken<DeviceSummary>(
      client,
      DEVICES_COMBINED_DEVICES_V1,
      { limit: MAX_PAGE_SIZE, sort: "hostname.asc" },
      true,
      DEVICE_PAGE_CURSOR,
      MAX_DATA_SOURCE_PAGES,
    );

    return {
      result: resources.map((device) => ({
        label: device.hostname
          ? `${device.hostname}${device.platform_name ? ` (${device.platform_name})` : ""}`
          : device.device_id,
        key: device.device_id,
      })),
    };
  },
  examplePayload: selectHostExamplePayload,
});
