import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { INTENT_API_BASE } from "../constants";
import { selectNetworkDeviceExamplePayload } from "../examplePayloads/devices";
import { selectNetworkDeviceInputs } from "../inputs";
import type { NetworkDevice } from "../types";
import { fetchPaginated } from "../utils";

export const selectNetworkDevice = dataSource({
  display: {
    label: "Select Network Device",
    description: "Select a device from the Catalyst Center inventory.",
  },
  inputs: selectNetworkDeviceInputs,
  dataSourceType: "picklist",
  perform: async (_context, { connection }) => {
    const client = await createClient(connection);

    const devices = await fetchPaginated<NetworkDevice>(client, {
      path: `${INTENT_API_BASE}/network-device`,
      fetchAll: true,
    });

    const result = devices.map<Element>((device) => ({
      key: device.id,
      label:
        device.hostname ||
        device.managementIpAddress ||
        device.serialNumber ||
        device.id,
    }));

    return { result };
  },
  examplePayload: selectNetworkDeviceExamplePayload,
});
