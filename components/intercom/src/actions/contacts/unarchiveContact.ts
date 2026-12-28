import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { unarchiveContactExamplePayload } from "../../examplePayloads/contacts";
import { unarchiveContactInputs } from "../../inputs";
import { unarchiveContactOutputSchema } from "../../outputSchemas";

export const unarchiveContact = action({
  display: {
    label: "Unarchive Contact",
    description: "Unarchive an archived Contact.",
  },
  inputs: unarchiveContactInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, id }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.post(
      `/contacts/${encodeURIComponent(id)}/unarchive`,
    );
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: unarchiveContactOutputSchema,
  }),
  examplePerform: async () => unarchiveContactExamplePayload,
  examplePayload: unarchiveContactExamplePayload,
});
