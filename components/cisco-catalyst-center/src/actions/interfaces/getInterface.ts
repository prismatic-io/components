import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getInterfaceExamplePayload } from "../../examplePayloads/interfaces";
import { getInterfaceInputs } from "../../inputs";
import { getInterfaceOutputSchema } from "../../outputSchemas";
import type { DeviceInterface, IntentApiResponse } from "../../types";

export const getInterface = action({
  display: {
    label: "Get Interface",
    description: "Retrieve a single interface by its UUID.",
  },
  inputs: getInterfaceInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getInterfaceOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, interfaceId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<DeviceInterface>>(
      `${INTENT_API_BASE}/interface/${encodeURIComponent(interfaceId)}`,
    );

    return { data };
  },
  examplePayload: getInterfaceExamplePayload,
});
