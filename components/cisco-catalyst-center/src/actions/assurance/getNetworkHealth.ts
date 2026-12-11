import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getNetworkHealthExamplePayload } from "../../examplePayloads/assurance";
import { getNetworkHealthInputs } from "../../inputs";
import { getNetworkHealthOutputSchema } from "../../outputSchemas";
import type { NetworkHealthResponse } from "../../types";

export const getNetworkHealth = action({
  display: {
    label: "Get Network Health",
    description:
      "Retrieve overall network health at a point in time, broken down by device category such as access, distribution, core, router, and wireless.",
  },
  inputs: getNetworkHealthInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getNetworkHealthOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => getNetworkHealthExamplePayload,
  perform: async (context, { connection, timestamp }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<NetworkHealthResponse>(
      `${INTENT_API_BASE}/network-health`,
      { params: { timestamp } },
    );

    return { data };
  },
  examplePayload: getNetworkHealthExamplePayload,
});
