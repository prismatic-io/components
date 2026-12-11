import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { listDiscoveryDevicesExamplePayload } from "../../examplePayloads/discovery";
import { listDiscoveryDevicesInputs } from "../../inputs";
import { listDiscoveryDevicesOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, NetworkDevice } from "../../types";

export const listDiscoveryDevices = action({
  display: {
    label: "List Discovered Devices",
    description: "List the devices a discovery job found.",
  },
  inputs: listDiscoveryDevicesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listDiscoveryDevicesOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => listDiscoveryDevicesExamplePayload,
  perform: async (context, { connection, discoveryId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<NetworkDevice[]>>(
      `${INTENT_API_BASE}/discovery/${encodeURIComponent(discoveryId)}/network-device`,
    );

    return { data };
  },
  examplePayload: listDiscoveryDevicesExamplePayload,
});
