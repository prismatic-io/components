import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getNetworkDeviceExamplePayload } from "../../examplePayloads/devices";
import { getNetworkDeviceInputs } from "../../inputs";
import { getNetworkDeviceOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, NetworkDevice } from "../../types";

export const getNetworkDevice = action({
  display: {
    label: "Get Network Device",
    description:
      "Retrieve a single device from the Catalyst Center inventory by its UUID.",
  },
  inputs: getNetworkDeviceInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getNetworkDeviceOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, deviceId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<NetworkDevice>>(
      `${INTENT_API_BASE}/network-device/${encodeURIComponent(deviceId)}`,
    );

    return { data };
  },
  examplePayload: getNetworkDeviceExamplePayload,
});
