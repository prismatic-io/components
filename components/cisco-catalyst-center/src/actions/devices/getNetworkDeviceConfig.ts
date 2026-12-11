import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getNetworkDeviceConfigExamplePayload } from "../../examplePayloads/devices";
import { getNetworkDeviceConfigInputs } from "../../inputs";
import { getNetworkDeviceConfigOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse } from "../../types";

export const getNetworkDeviceConfig = action({
  display: {
    label: "Get Network Device Configuration",
    description:
      "Retrieve the running configuration Catalyst Center last collected from a device, as text.",
  },
  inputs: getNetworkDeviceConfigInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getNetworkDeviceConfigOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, deviceId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<string>>(
      `${INTENT_API_BASE}/network-device/${encodeURIComponent(deviceId)}/config`,
    );

    return { data };
  },
  examplePayload: getNetworkDeviceConfigExamplePayload,
});
