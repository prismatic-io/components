import { action, outputSchema } from "@prismatic-io/spectral";
import { createOpsManagementClient } from "../../client";
import { closeOpsAlertExamplePayload } from "../../examplePayloads";
import { closeOpsAlertInputs } from "../../inputs";
import { closeOpsAlertOutputSchema } from "../../outputSchemas";

export const closeOpsAlert = action({
  display: {
    label: "Close Ops Alert",
    description: "Closes (resolves) an Ops alert.",
  },
  inputs: closeOpsAlertInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: closeOpsAlertOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, { connection, opsAlertId }) => {
    const { client } = await createOpsManagementClient(
      connection,
      context.debug.enabled,
    );
    const { data } = await client.post(`/v1/alerts/${opsAlertId}/close`);
    return { data };
  },
  examplePerform: async () => closeOpsAlertExamplePayload,
  examplePayload: closeOpsAlertExamplePayload,
});
