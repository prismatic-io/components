import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getExecutionStatusExamplePayload } from "../../examplePayloads/tasks";
import { getExecutionStatusInputs } from "../../inputs";
import { getExecutionStatusOutputSchema } from "../../outputSchemas";
import type { ExecutionStatus } from "../../types";

export const getExecutionStatus = action({
  display: {
    label: "Get Execution Status",
    description:
      "Retrieve the status of an asynchronous operation by its execution ID. Site create, site delete, and device-to-site assignment return an execution ID rather than a task ID, and must be resolved here rather than with Get Task.",
  },
  inputs: getExecutionStatusInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getExecutionStatusOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, executionId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<ExecutionStatus>(
      `${INTENT_API_BASE}/dnacaap/management/execution-status/${encodeURIComponent(executionId)}`,
    );

    return { data };
  },
  examplePayload: getExecutionStatusExamplePayload,
});
