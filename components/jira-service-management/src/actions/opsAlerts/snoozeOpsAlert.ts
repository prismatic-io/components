import { action, outputSchema } from "@prismatic-io/spectral";
import { createOpsManagementClient } from "../../client";
import { snoozeOpsAlertExamplePayload } from "../../examplePayloads";
import { snoozeOpsAlertInputs } from "../../inputs";
import { snoozeOpsAlertOutputSchema } from "../../outputSchemas";

export const snoozeOpsAlert = action({
  display: {
    label: "Snooze Ops Alert",
    description: "Snoozes an Ops alert until the supplied ISO-8601 timestamp.",
  },
  inputs: snoozeOpsAlertInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: snoozeOpsAlertOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, opsAlertId, opsAlertSnoozeEndTime },
  ) => {
    const { client } = await createOpsManagementClient(
      connection,
      context.debug.enabled,
    );
    const { data } = await client.post(`/v1/alerts/${opsAlertId}/snooze`, {
      endTime: opsAlertSnoozeEndTime,
    });
    return { data };
  },
  examplePerform: async () => snoozeOpsAlertExamplePayload,
  examplePayload: snoozeOpsAlertExamplePayload,
});
