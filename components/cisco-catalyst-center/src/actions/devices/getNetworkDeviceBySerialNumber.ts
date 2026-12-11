import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getNetworkDeviceBySerialNumberExamplePayload } from "../../examplePayloads/devices";
import { getNetworkDeviceBySerialNumberInputs } from "../../inputs";
import { getNetworkDeviceBySerialNumberOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, NetworkDevice } from "../../types";

export const getNetworkDeviceBySerialNumber = action({
  display: {
    label: "Get Network Device by Serial Number",
    description:
      "Retrieve a device from the Catalyst Center inventory by its serial number.",
  },
  inputs: getNetworkDeviceBySerialNumberInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getNetworkDeviceBySerialNumberOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, serialNumber }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<NetworkDevice>>(
      `${INTENT_API_BASE}/network-device/serial-number/${encodeURIComponent(serialNumber)}`,
    );

    return { data };
  },
  examplePayload: getNetworkDeviceBySerialNumberExamplePayload,
});
