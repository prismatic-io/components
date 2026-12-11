import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { listInterfacesByDeviceExamplePayload } from "../../examplePayloads/interfaces";
import { listInterfacesByDeviceInputs } from "../../inputs";
import { listInterfacesByDeviceOutputSchema } from "../../outputSchemas";
import type { DeviceInterface, IntentApiResponse } from "../../types";

export const listInterfacesByDevice = action({
  display: {
    label: "List Interfaces by Device",
    description: "List every interface on a single network device.",
  },
  inputs: listInterfacesByDeviceInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listInterfacesByDeviceOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => listInterfacesByDeviceExamplePayload,
  perform: async (context, { connection, deviceId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<DeviceInterface[]>>(
      `${INTENT_API_BASE}/interface/network-device/${encodeURIComponent(deviceId)}`,
    );

    return { data };
  },
  examplePayload: listInterfacesByDeviceExamplePayload,
});
