import { action } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteTagExamplePayload } from "../../examplePayloads/tags";
import { deleteTagInputs } from "../../inputs";

export const deleteTag = action({
  display: {
    label: "Delete Tag",
    description: "Delete an existing Tag.",
  },
  inputs: deleteTagInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, id }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.delete(`/tags/${encodeURIComponent(id)}`);
    return { data };
  },
  examplePerform: async () => deleteTagExamplePayload,
  examplePayload: deleteTagExamplePayload,
});
