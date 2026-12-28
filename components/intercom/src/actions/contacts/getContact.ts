import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getContactExamplePayload } from "../../examplePayloads/contacts";
import { getContactInputs } from "../../inputs";
import { getContactOutputSchema } from "../../outputSchemas";

export const getContact = action({
  display: {
    label: "Get Contact",
    description: "Retrieves an existing Contact.",
  },
  inputs: getContactInputs,
  performSafety: "safe",
  perform: async (context, { connection, id }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.get(`/contacts/${encodeURIComponent(id)}`);

    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getContactOutputSchema,
  }),
  examplePayload: getContactExamplePayload,
});
