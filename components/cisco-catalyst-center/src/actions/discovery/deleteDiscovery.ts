import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { deleteDiscoveryExamplePayload } from "../../examplePayloads/discovery";
import { deleteDiscoveryInputs } from "../../inputs";
import { deleteDiscoveryOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, TaskReference } from "../../types";

export const deleteDiscovery = action({
  display: {
    label: "Delete Discovery",
    description:
      "Delete a discovery job. Catalyst Center runs this asynchronously and returns a task ID.",
  },
  inputs: deleteDiscoveryInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteDiscoveryOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => deleteDiscoveryExamplePayload,
  perform: async (context, { connection, discoveryId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.delete<IntentApiResponse<TaskReference>>(
      `${INTENT_API_BASE}/discovery/${encodeURIComponent(discoveryId)}`,
    );

    return { data };
  },
  examplePayload: deleteDiscoveryExamplePayload,
});
