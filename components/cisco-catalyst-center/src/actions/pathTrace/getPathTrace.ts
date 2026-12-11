import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getPathTraceExamplePayload } from "../../examplePayloads/pathTrace";
import { getPathTraceInputs } from "../../inputs";
import { getPathTraceOutputSchema } from "../../outputSchemas";
import type { PathTraceResponse } from "../../types";

export const getPathTrace = action({
  display: {
    label: "Get Path Trace",
    description:
      "Retrieve the result of a path trace, including each hop along the path and any statistics that were requested.",
  },
  inputs: getPathTraceInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getPathTraceOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, flowAnalysisId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<PathTraceResponse>(
      `${INTENT_API_BASE}/flow-analysis/${encodeURIComponent(flowAnalysisId)}`,
    );

    return { data };
  },
  examplePayload: getPathTraceExamplePayload,
});
