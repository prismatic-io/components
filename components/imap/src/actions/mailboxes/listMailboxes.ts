import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listMailboxesExamplePayload } from "../../examplePayloads";
import { listMailboxesInputs } from "../../inputs";
import { listMailboxesOutputSchema } from "../../outputSchemas";

export const listMailboxes = action({
  display: {
    label: "List Mailboxes",
    description: "Returns a list of available mailboxes.",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      const data = (await client.list()).map((mailbox) => ({
        ...mailbox,
        flags: [...mailbox.flags],
      }));

      return { data };
    } finally {
      client.close();
    }
  },
  examplePerform: async () => listMailboxesExamplePayload,
  inputs: listMailboxesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listMailboxesOutputSchema,
  }),
  examplePayload: listMailboxesExamplePayload,
});
