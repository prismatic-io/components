import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { listIssuesExamplePayload } from "../../examplePayloads/assurance";
import { listIssuesInputs } from "../../inputs";
import { listIssuesOutputSchema } from "../../outputSchemas";
import type { AssuranceIssue, IntentApiResponse } from "../../types";

export const listIssues = action({
  display: {
    label: "List Issues",
    description:
      "List assurance issues across the network, or narrow them to one site, device, or client. Priority and AI Driven filters are accepted only when neither a device ID nor a client MAC address is supplied.",
  },
  inputs: listIssuesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listIssuesOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => listIssuesExamplePayload,
  perform: async (context, { connection, siteId, deviceId, filters }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { startTime, endTime, macAddress, priority, issueStatus, aiDriven } =
      filters ?? {};

    const { data } = await client.get<IntentApiResponse<AssuranceIssue[]>>(
      `${INTENT_API_BASE}/issues`,
      {
        params: {
          startTime,
          endTime,
          siteId,
          deviceId,
          macAddress,
          priority,
          issueStatus,
          aiDriven,
        },
      },
    );

    return { data };
  },
  examplePayload: listIssuesExamplePayload,
});
