import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { createTagExamplePayload } from "../../examplePayloads/tags";
import { createTagInputs } from "../../inputs";
import { createTagOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, TaskReference } from "../../types";

export const createTag = action({
  display: {
    label: "Create Tag",
    description:
      "Create a tag that devices and interfaces can be grouped under. Catalyst Center runs this asynchronously and returns a task ID.",
  },
  inputs: createTagInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createTagOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => createTagExamplePayload,
  perform: async (context, { connection, name, description }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.post<IntentApiResponse<TaskReference>>(
      `${INTENT_API_BASE}/tag`,
      { name, description },
    );

    return { data };
  },
  examplePayload: createTagExamplePayload,
});
