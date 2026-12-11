import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { listNetworkDevicesExamplePayload } from "../../examplePayloads/devices";
import { listNetworkDevicesInputs } from "../../inputs";
import { listNetworkDevicesOutputSchema } from "../../outputSchemas";
import type { NetworkDevice } from "../../types";
import { fetchPaginated } from "../../utils";

export const listNetworkDevices = action({
  display: {
    label: "List Network Devices",
    description:
      "List the devices in the Catalyst Center inventory, optionally narrowed by hostname, address, family, role, reachability, or software.",
  },
  inputs: listNetworkDevicesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listNetworkDevicesOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => listNetworkDevicesExamplePayload,
  perform: async (context, { connection, fetchAll, pagination, filters }) => {
    const client = await createClient(connection, context.debug.enabled);

    const devices = await fetchPaginated<NetworkDevice>(client, {
      path: `${INTENT_API_BASE}/network-device`,
      params: filters,
      fetchAll,
      offset: pagination?.offset,
      limit: pagination?.limit,
    });

    return { data: { response: devices } };
  },
  examplePayload: listNetworkDevicesExamplePayload,
});
