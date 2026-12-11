import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { initiatePathTraceExamplePayload } from "../../examplePayloads/pathTrace";
import { initiatePathTraceInputs } from "../../inputs";
import { initiatePathTraceOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse } from "../../types";

export const initiatePathTrace = action({
  display: {
    label: "Initiate Path Trace",
    description:
      "Start a path trace between two IP addresses to map the hops a flow takes across the network. Catalyst Center runs this asynchronously and returns a flow analysis ID; retrieve the result with Get Path Trace.",
  },
  inputs: initiatePathTraceInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: initiatePathTraceOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => initiatePathTraceExamplePayload,
  perform: async (
    context,
    { connection, sourceIP, destIP, flowDetails, traceOptions },
  ) => {
    const client = await createClient(connection, context.debug.enabled);
    const { sourcePort, destPort, protocol } = flowDetails ?? {};
    const { inclusions, controlPath, periodicRefresh } = traceOptions ?? {};

    const { data } = await client.post<
      IntentApiResponse<{ flowAnalysisId: string; taskId: string; url: string }>
    >(`${INTENT_API_BASE}/flow-analysis`, {
      sourceIP,
      destIP,
      sourcePort,
      destPort,
      protocol,
      inclusions: inclusions?.length ? inclusions : undefined,
      controlPath,
      periodicRefresh,
    });

    return { data };
  },
  examplePayload: initiatePathTraceExamplePayload,
});
