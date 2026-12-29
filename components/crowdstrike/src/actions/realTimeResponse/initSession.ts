import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { initSessionExamplePayload } from "../../examplePayloads/realTimeResponse";
import { initSessionInputs } from "../../inputs";
import { initSessionOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { REAL_TIME_RESPONSE_ENTITIES_SESSIONS_V1 } from "../../constants";

export const initSession = action({
  display: {
    label: "Initialize RTR Session",
    description: "Open a Real Time Response session against a host",
  },
  inputs: initSessionInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: initSessionOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.post<FalconResponse>(
      REAL_TIME_RESPONSE_ENTITIES_SESSIONS_V1,
      { device_id: params.hostId, queue_offline: params.queueOffline },
    );

    return { data };
  },
  examplePerform: async (_context, params) => {
    const [session] = (initSessionExamplePayload.data.resources ??
      []) as Record<string, string>[];

    return {
      data: {
        ...initSessionExamplePayload.data,
        resources: [{ ...session, device_id: params.hostId }],
      },
    };
  },
  examplePayload: initSessionExamplePayload,
});
