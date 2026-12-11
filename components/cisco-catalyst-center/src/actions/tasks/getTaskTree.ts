import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getTaskTreeExamplePayload } from "../../examplePayloads/tasks";
import { getTaskTreeInputs } from "../../inputs";
import { getTaskTreeOutputSchema } from "../../outputSchemas";
import type { CatalystCenterTask, IntentApiResponse } from "../../types";

export const getTaskTree = action({
  display: {
    label: "Get Task Tree",
    description:
      "Retrieve a task and every subtask beneath it, which is where the specific failure of a multi-step operation is usually recorded.",
  },
  inputs: getTaskTreeInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getTaskTreeOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, taskId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<CatalystCenterTask[]>>(
      `${INTENT_API_BASE}/task/${encodeURIComponent(taskId)}/tree`,
    );

    return { data };
  },
  examplePayload: getTaskTreeExamplePayload,
});
