import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listTagsExamplePayload } from "../../examplePayloads/tags";
import { listTagsInputs } from "../../inputs";
import { listTagsOutputSchema } from "../../outputSchemas";

export const listTags = action({
  display: {
    label: "List Tags",
    description: "List all Tags.",
  },
  inputs: listTagsInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.get("/tags");
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listTagsOutputSchema,
  }),
  examplePerform: async () => listTagsExamplePayload,
  examplePayload: listTagsExamplePayload,
});
