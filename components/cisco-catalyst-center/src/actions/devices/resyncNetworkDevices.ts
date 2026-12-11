import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { resyncNetworkDevicesExamplePayload } from "../../examplePayloads/devices";
import { resyncNetworkDevicesInputs } from "../../inputs";
import { resyncNetworkDevicesOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, TaskReference } from "../../types";
import { requireNonEmptyList } from "../../utils";

export const resyncNetworkDevices = action({
  display: {
    label: "Resync Network Devices",
    description:
      "Ask Catalyst Center to recollect configuration and inventory data from the given devices. Catalyst Center runs this asynchronously and returns a task ID.",
  },
  inputs: resyncNetworkDevicesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: resyncNetworkDevicesOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => resyncNetworkDevicesExamplePayload,
  perform: async (context, { connection, deviceIds, forceSync }) => {
    requireNonEmptyList(deviceIds, "Device IDs");
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.put<IntentApiResponse<TaskReference>>(
      `${INTENT_API_BASE}/network-device/sync`,
      deviceIds,
      { params: { forceSync } },
    );

    return { data };
  },
  examplePayload: resyncNetworkDevicesExamplePayload,
});
