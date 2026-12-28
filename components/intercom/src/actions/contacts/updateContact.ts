import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { updateContactExamplePayload } from "../../examplePayloads/contacts";
import { updateContactInputs } from "../../inputs";
import { updateContactOutputSchema } from "../../outputSchemas";

export const updateContact = action({
  display: {
    label: "Update Contact",
    description: "Update an existing Contact.",
  },
  inputs: updateContactInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, id, additionalFields, ...fields }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.put(`/contacts/${encodeURIComponent(id)}`, {
      ...fields,
      ...additionalFields,
    });
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateContactOutputSchema,
  }),
  examplePerform: async () => updateContactExamplePayload,
  examplePayload: updateContactExamplePayload,
});
