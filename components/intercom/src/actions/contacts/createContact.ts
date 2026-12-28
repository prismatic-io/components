import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createContactExamplePayload } from "../../examplePayloads/contacts";
import { createContactInputs } from "../../inputs";
import { createContactOutputSchema } from "../../outputSchemas";

export const createContact = action({
  display: {
    label: "Create Contact",
    description: "Create a new Contact.",
  },
  inputs: createContactInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, additionalFields, ...fields }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.post("/contacts", {
      ...fields,
      ...additionalFields,
    });
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createContactOutputSchema,
  }),
  examplePerform: async () => createContactExamplePayload,
  examplePayload: createContactExamplePayload,
});
