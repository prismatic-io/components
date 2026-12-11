import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { startDiscoveryExamplePayload } from "../../examplePayloads/discovery";
import { startDiscoveryInputs } from "../../inputs";
import { startDiscoveryOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, TaskReference } from "../../types";

export const startDiscovery = action({
  display: {
    label: "Start Discovery",
    description:
      "Start a discovery job to find devices on the network. Catalyst Center runs this asynchronously and returns a task ID; poll Get Task with that ID, since a queued discovery can still fail, for example when the name duplicates an existing job.",
  },
  inputs: startDiscoveryInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: startDiscoveryOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => startDiscoveryExamplePayload,
  perform: async (
    context,
    {
      connection,
      name,
      discoveryType,
      ipAddressList,
      globalCredentialIdList,
      ipFilterList,
      discoveryCliCredentials,
      discoverySnmpCredentials,
      discoveryOptions,
    },
  ) => {
    const client = await createClient(connection, context.debug.enabled);

    const body = {
      name,
      discoveryType,
      ipAddressList,
      globalCredentialIdList,
      ipFilterList,
      ...discoveryCliCredentials,
      ...(discoverySnmpCredentials?.configuration
        ? {
            snmpVersion: discoverySnmpCredentials.configuration,
            ...discoverySnmpCredentials.values,
          }
        : {}),
      ...discoveryOptions,
    };

    const { data } = await client.post<IntentApiResponse<TaskReference>>(
      `${INTENT_API_BASE}/discovery`,
      body,
    );

    return { data };
  },
  examplePayload: startDiscoveryExamplePayload,
});
