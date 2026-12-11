import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getTaskExamplePayload } from "../../examplePayloads/tasks";
import { getTaskInputs } from "../../inputs";
import { getTaskOutputSchema } from "../../outputSchemas";
import type { CatalystCenterTask, IntentApiResponse } from "../../types";

export const getTask = action({
  display: {
    label: "Get Task",
    description:
      "Retrieve the status of an asynchronous operation by its task ID. A task is finished once endTime is present; isError then reports whether it succeeded, and failureReason carries the cause when it did not.",
  },
  inputs: getTaskInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getTaskOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, taskId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<CatalystCenterTask>>(
      `${INTENT_API_BASE}/task/${encodeURIComponent(taskId)}`,
    );

    return { data };
  },
  examplePayload: getTaskExamplePayload,
});
