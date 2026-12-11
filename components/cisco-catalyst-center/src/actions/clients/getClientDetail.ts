import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getClientDetailExamplePayload } from "../../examplePayloads/clients";
import { getClientDetailInputs } from "../../inputs";
import { getClientDetailOutputSchema } from "../../outputSchemas";
import type { ClientDetailResponse } from "../../types";

export const getClientDetail = action({
  display: {
    label: "Get Client Detail",
    description:
      "Retrieve connection details, health scores, and onboarding history for a single client device.",
  },
  inputs: getClientDetailInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getClientDetailOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, macAddress, timestamp }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<ClientDetailResponse>(
      `${INTENT_API_BASE}/client-detail`,
      { params: { macAddress, timestamp } },
    );

    return { data };
  },
  examplePayload: getClientDetailExamplePayload,
});
