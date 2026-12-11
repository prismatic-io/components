import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getClientHealthExamplePayload } from "../../examplePayloads/clients";
import { getClientHealthInputs } from "../../inputs";
import { getClientHealthOutputSchema } from "../../outputSchemas";
import type { ClientHealthResponse } from "../../types";

export const getClientHealth = action({
  display: {
    label: "Get Client Health",
    description:
      "Retrieve overall client health scores, broken down by wired and wireless clients.",
  },
  inputs: getClientHealthInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getClientHealthOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => getClientHealthExamplePayload,
  perform: async (context, { connection, timestamp }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<ClientHealthResponse>(
      `${INTENT_API_BASE}/client-health`,
      { params: { timestamp } },
    );

    return { data };
  },
  examplePayload: getClientHealthExamplePayload,
});
