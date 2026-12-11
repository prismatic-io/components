import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { countNetworkDevicesExamplePayload } from "../../examplePayloads/devices";
import { countNetworkDevicesInputs } from "../../inputs";
import { countNetworkDevicesOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse } from "../../types";

export const countNetworkDevices = action({
  display: {
    label: "Count Network Devices",
    description:
      "Return how many devices in the inventory match the supplied filters, without retrieving the devices themselves.",
  },
  inputs: countNetworkDevicesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: countNetworkDevicesOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => countNetworkDevicesExamplePayload,
  perform: async (context, { connection, filters }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<number>>(
      `${INTENT_API_BASE}/network-device/count`,
      { params: filters },
    );

    return { data };
  },
  examplePayload: countNetworkDevicesExamplePayload,
});
