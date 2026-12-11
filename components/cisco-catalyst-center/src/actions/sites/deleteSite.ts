import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { deleteSiteExamplePayload } from "../../examplePayloads/sites";
import { deleteSiteInputs } from "../../inputs";
import { deleteSiteOutputSchema } from "../../outputSchemas";
import type { ExecutionReference } from "../../types";

export const deleteSite = action({
  display: {
    label: "Delete Site",
    description:
      "Delete an area, building, or floor from the site hierarchy. Catalyst Center runs this asynchronously and returns an execution ID; poll Get Execution Status with that ID to learn whether the site was deleted.",
  },
  inputs: deleteSiteInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteSiteOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => deleteSiteExamplePayload,
  perform: async (context, { connection, siteId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.delete<ExecutionReference>(
      `${INTENT_API_BASE}/site/${encodeURIComponent(siteId)}`,
    );

    return { data };
  },
  examplePayload: deleteSiteExamplePayload,
});
