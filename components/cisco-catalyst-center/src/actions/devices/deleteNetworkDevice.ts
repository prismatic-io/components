import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { deleteNetworkDeviceExamplePayload } from "../../examplePayloads/devices";
import { deleteNetworkDeviceInputs } from "../../inputs";
import { deleteNetworkDeviceOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, TaskReference } from "../../types";

export const deleteNetworkDevice = action({
  display: {
    label: "Delete Network Device",
    description:
      "Remove a device from the Catalyst Center inventory. Catalyst Center runs this asynchronously and returns a task ID; poll Get Task with that ID to learn whether the device was removed.",
  },
  inputs: deleteNetworkDeviceInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteNetworkDeviceOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => deleteNetworkDeviceExamplePayload,
  perform: async (context, { connection, deviceId, cleanConfig }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.delete<IntentApiResponse<TaskReference>>(
      `${INTENT_API_BASE}/network-device/${encodeURIComponent(deviceId)}`,
      { params: { cleanConfig } },
    );

    return { data };
  },
  examplePayload: deleteNetworkDeviceExamplePayload,
});
