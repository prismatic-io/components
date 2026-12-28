import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { updateTagExamplePayload } from "../../examplePayloads/tags";
import { updateTagInputs } from "../../inputs";
import { updateTagOutputSchema } from "../../outputSchemas";

export const updateTag = action({
  display: {
    label: "Update Tag",
    description: "Update an existing Tag.",
  },
  inputs: updateTagInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, ...payload }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.post("/tags", payload);
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateTagOutputSchema,
  }),
  examplePerform: async () => updateTagExamplePayload,
  examplePayload: updateTagExamplePayload,
});
