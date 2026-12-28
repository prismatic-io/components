import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteContactExamplePayload } from "../../examplePayloads/contacts";
import { deleteContactInputs } from "../../inputs";
import { deleteContactOutputSchema } from "../../outputSchemas";

export const deleteContact = action({
  display: {
    label: "Delete Contact",
    description: "Delete an existing Contact.",
  },
  inputs: deleteContactInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, id }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.delete(`/contacts/${encodeURIComponent(id)}`);
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteContactOutputSchema,
  }),
  examplePerform: async () => deleteContactExamplePayload,
  examplePayload: deleteContactExamplePayload,
});
