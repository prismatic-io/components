import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { checkCommandStatusExamplePayload } from "../../examplePayloads/realTimeResponse";
import { checkCommandStatusInputs } from "../../inputs";
import { checkCommandStatusOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { REAL_TIME_RESPONSE_ENTITIES_COMMAND_V1 } from "../../constants";

export const checkCommandStatus = action({
  display: {
    label: "Check RTR Command Status",
    description:
      "Collect the output of a Real Time Response command that was submitted earlier",
  },
  inputs: checkCommandStatusInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: checkCommandStatusOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get<FalconResponse>(
      REAL_TIME_RESPONSE_ENTITIES_COMMAND_V1,
      {
        params: {
          cloud_request_id: params.cloudRequestId,
          sequence_id: params.sequenceId ?? 0,
        },
      },
    );

    return { data };
  },
  examplePayload: checkCommandStatusExamplePayload,
});
