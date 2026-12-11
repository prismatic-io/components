import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getDiscoveryExamplePayload } from "../../examplePayloads/discovery";
import { getDiscoveryInputs } from "../../inputs";
import { getDiscoveryOutputSchema } from "../../outputSchemas";
import type { DiscoveryResponse } from "../../types";

export const getDiscovery = action({
  display: {
    label: "Get Discovery",
    description:
      "Retrieve a discovery job's configuration and its current progress.",
  },
  inputs: getDiscoveryInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getDiscoveryOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, discoveryId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<DiscoveryResponse>(
      `${INTENT_API_BASE}/discovery/${encodeURIComponent(discoveryId)}`,
    );

    return { data };
  },
  examplePayload: getDiscoveryExamplePayload,
});
