import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { archiveContactExamplePayload } from "../../examplePayloads/contacts";
import { archiveContactInputs } from "../../inputs";
import { archiveContactOutputSchema } from "../../outputSchemas";

export const archiveContact = action({
  display: {
    label: "Archive Contact",
    description: "Archive an existing Contact.",
  },
  inputs: archiveContactInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, id }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.post(
      `/contacts/${encodeURIComponent(id)}/archive`,
    );
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: archiveContactOutputSchema,
  }),
  examplePerform: async () => archiveContactExamplePayload,
  examplePayload: archiveContactExamplePayload,
});
