import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { attachTagExamplePayload } from "../../examplePayloads/contacts";
import { attachTagInputs } from "../../inputs";
import { attachTagOutputSchema } from "../../outputSchemas";

export const attachTag = action({
  display: {
    label: "Attach Tag to Contact",
    description: "Attach a Tag to a Contact.",
  },
  inputs: attachTagInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, id, tagId }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.post(
      `/contacts/${encodeURIComponent(id)}/tags`,
      { id: tagId },
    );
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: attachTagOutputSchema,
  }),
  examplePerform: async () => attachTagExamplePayload,
  examplePayload: attachTagExamplePayload,
});
