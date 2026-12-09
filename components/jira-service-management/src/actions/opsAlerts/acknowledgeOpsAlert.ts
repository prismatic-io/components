import { action, outputSchema } from "@prismatic-io/spectral";
import { createOpsManagementClient } from "../../client";
import { acknowledgeOpsAlertExamplePayload } from "../../examplePayloads";
import { acknowledgeOpsAlertInputs } from "../../inputs";
import { acknowledgeOpsAlertOutputSchema } from "../../outputSchemas";

export const acknowledgeOpsAlert = action({
  display: {
    label: "Acknowledge Ops Alert",
    description: "Acknowledges an Ops alert.",
  },
  inputs: acknowledgeOpsAlertInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: acknowledgeOpsAlertOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, { connection, opsAlertId }) => {
    const { client } = await createOpsManagementClient(
      connection,
      context.debug.enabled,
    );
    const { data } = await client.post(`/v1/alerts/${opsAlertId}/acknowledge`);
    return { data };
  },
  examplePerform: async () => acknowledgeOpsAlertExamplePayload,
  examplePayload: acknowledgeOpsAlertExamplePayload,
});
