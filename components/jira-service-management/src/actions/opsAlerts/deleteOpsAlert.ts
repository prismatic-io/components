import { action, outputSchema } from "@prismatic-io/spectral";
import { createOpsManagementClient } from "../../client";
import { deleteOpsAlertExamplePayload } from "../../examplePayloads";
import { deleteOpsAlertInputs } from "../../inputs";
import { deleteOpsAlertOutputSchema } from "../../outputSchemas";

export const deleteOpsAlert = action({
  display: {
    label: "Delete Ops Alert",
    description: "Deletes an Ops alert.",
  },
  inputs: deleteOpsAlertInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteOpsAlertOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, { connection, opsAlertId }) => {
    const { client } = await createOpsManagementClient(
      connection,
      context.debug.enabled,
    );
    await client.delete(`/v1/alerts/${opsAlertId}`);
    return {
      data: {
        success: true,
        id: opsAlertId,
        message: "Ops alert delete request accepted",
      },
    };
  },
  examplePerform: async (_context, { opsAlertId }) => ({
    data: { ...deleteOpsAlertExamplePayload.data, id: opsAlertId },
  }),
  examplePayload: deleteOpsAlertExamplePayload,
});
