import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getInterfaceByIpExamplePayload } from "../../examplePayloads/interfaces";
import { getInterfaceByIpInputs } from "../../inputs";
import { getInterfaceByIpOutputSchema } from "../../outputSchemas";
import type { DeviceInterface, IntentApiResponse } from "../../types";

export const getInterfaceByIp = action({
  display: {
    label: "Get Interface by IP Address",
    description: "Retrieve the interfaces that carry a given IP address.",
  },
  inputs: getInterfaceByIpInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getInterfaceByIpOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, ipAddress }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<DeviceInterface[]>>(
      `${INTENT_API_BASE}/interface/ip-address/${encodeURIComponent(ipAddress)}`,
    );

    return { data };
  },
  examplePayload: getInterfaceByIpExamplePayload,
});
