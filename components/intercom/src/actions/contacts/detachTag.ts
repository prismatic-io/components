import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { detachTagExamplePayload } from "../../examplePayloads/contacts";
import { detachTagInputs } from "../../inputs";
import { detachTagOutputSchema } from "../../outputSchemas";

export const detachTag = action({
  display: {
    label: "Detach Tag from Contact",
    description: "Detach a Tag from a Contact.",
  },
  inputs: detachTagInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, id, tagId }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.delete(
      `/contacts/${encodeURIComponent(id)}/tags/${encodeURIComponent(tagId)}`,
    );
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: detachTagOutputSchema,
  }),
  examplePerform: async () => detachTagExamplePayload,
  examplePayload: detachTagExamplePayload,
});
