import { action, outputSchema } from "@prismatic-io/spectral";
import { createOpsManagementClient } from "../../client";
import { getOpsAlertExamplePayload } from "../../examplePayloads";
import { getOpsAlertInputs } from "../../inputs";
import { getOpsAlertOutputSchema } from "../../outputSchemas";

export const getOpsAlert = action({
  display: {
    label: "Get Ops Alert",
    description: "Returns a single Ops alert by identifier.",
  },
  inputs: getOpsAlertInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getOpsAlertOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, opsAlertId }) => {
    const { client } = await createOpsManagementClient(
      connection,
      context.debug.enabled,
    );
    const { data } = await client.get(`/v1/alerts/${opsAlertId}`);
    return { data };
  },
  examplePayload: getOpsAlertExamplePayload,
});
