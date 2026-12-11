import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getNetworkDeviceByIpExamplePayload } from "../../examplePayloads/devices";
import { getNetworkDeviceByIpInputs } from "../../inputs";
import { getNetworkDeviceByIpOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, NetworkDevice } from "../../types";

export const getNetworkDeviceByIp = action({
  display: {
    label: "Get Network Device by IP Address",
    description:
      "Retrieve a device from the Catalyst Center inventory by its management IP address.",
  },
  inputs: getNetworkDeviceByIpInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getNetworkDeviceByIpOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, ipAddress }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<NetworkDevice>>(
      `${INTENT_API_BASE}/network-device/ip-address/${encodeURIComponent(ipAddress)}`,
    );

    return { data };
  },
  examplePayload: getNetworkDeviceByIpExamplePayload,
});
