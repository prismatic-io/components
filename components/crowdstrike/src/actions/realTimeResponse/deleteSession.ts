import { action } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteSessionExamplePayload } from "../../examplePayloads/realTimeResponse";
import { deleteSessionInputs } from "../../inputs";
import { REAL_TIME_RESPONSE_ENTITIES_SESSIONS_V1 } from "../../constants";

export const deleteSession = action({
  display: {
    label: "Delete RTR Session",
    description: "Close a Real Time Response session on a host",
  },
  inputs: deleteSessionInputs,
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.delete<string>(
      REAL_TIME_RESPONSE_ENTITIES_SESSIONS_V1,
      { params: { session_id: params.sessionId } },
    );

    return { data };
  },
  examplePerform: async () => deleteSessionExamplePayload,
  examplePayload: deleteSessionExamplePayload,
});
