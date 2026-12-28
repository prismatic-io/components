import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createTagExamplePayload } from "../../examplePayloads/tags";
import { createTagInputs } from "../../inputs";
import { createTagOutputSchema } from "../../outputSchemas";

export const createTag = action({
  display: {
    label: "Create Tag",
    description: "Create a new Tag.",
  },
  inputs: createTagInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, ...payload }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.post("/tags", payload);
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createTagOutputSchema,
  }),
  examplePerform: async () => createTagExamplePayload,
  examplePayload: createTagExamplePayload,
});
