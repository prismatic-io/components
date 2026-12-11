import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { addNetworkDeviceExamplePayload } from "../../examplePayloads/devices";
import { addNetworkDeviceInputs } from "../../inputs";
import { addNetworkDeviceOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, TaskReference } from "../../types";

export const addNetworkDevice = action({
  display: {
    label: "Add Network Device",
    description:
      "Add a device to the Catalyst Center inventory. Catalyst Center runs this asynchronously and returns a task ID; poll Get Task with that ID to learn whether the device was onboarded.",
  },
  inputs: addNetworkDeviceInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: addNetworkDeviceOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => addNetworkDeviceExamplePayload,
  perform: async (
    context,
    {
      connection,
      ipAddress,
      deviceType,
      cliCredentials,
      snmpCredentials,
      httpCredentials,
      netconfPort,
    },
  ) => {
    const client = await createClient(connection, context.debug.enabled);

    const body = {
      ipAddress: [ipAddress],
      type: deviceType,
      netconfPort,
      ...cliCredentials,
      ...(snmpCredentials?.configuration
        ? {
            snmpVersion: snmpCredentials.configuration,
            ...snmpCredentials.values,
          }
        : {}),
      ...httpCredentials,
    };

    const { data } = await client.post<IntentApiResponse<TaskReference>>(
      `${INTENT_API_BASE}/network-device`,
      body,
    );

    return { data };
  },
  examplePayload: addNetworkDeviceExamplePayload,
});
