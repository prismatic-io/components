import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listSessionFilesExamplePayload } from "../../examplePayloads/realTimeResponse";
import { listSessionFilesInputs } from "../../inputs";
import { listSessionFilesOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { REAL_TIME_RESPONSE_ENTITIES_FILE_V2 } from "../../constants";

export const listSessionFiles = action({
  display: {
    label: "List RTR Session Files",
    description:
      "List the files that have been extracted from a host during a Real Time Response session",
  },
  inputs: listSessionFilesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listSessionFilesOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get<FalconResponse>(
      REAL_TIME_RESPONSE_ENTITIES_FILE_V2,
      { params: { session_id: params.sessionId } },
    );

    return { data };
  },
  examplePerform: async () => listSessionFilesExamplePayload,
  examplePayload: listSessionFilesExamplePayload,
});
