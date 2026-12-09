import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { renameMailboxExamplePayload } from "../../examplePayloads";
import { renameMailboxInputs } from "../../inputs";
import { renameMailboxOutputSchema } from "../../outputSchemas";
import { normalizeMailboxPath } from "../../util";

export const renameMailbox = action({
  display: {
    label: "Rename Mailbox",
    description: "Change the name of an existing mailbox.",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      const data = await client.mailboxRename(params.path, params.newPath);
      return { data };
    } finally {
      client.close();
    }
  },
  examplePerform: async (_context, { path, newPath }) => ({
    data: {
      ...renameMailboxExamplePayload.data,
      path: normalizeMailboxPath(path),
      newPath: normalizeMailboxPath(newPath),
    },
  }),
  inputs: renameMailboxInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: renameMailboxOutputSchema,
  }),
  examplePayload: renameMailboxExamplePayload,
});
