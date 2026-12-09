import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createMailboxExamplePayload } from "../../examplePayloads";
import { createMailboxInputs } from "../../inputs";
import { createMailboxOutputSchema } from "../../outputSchemas";
import { normalizeMailboxPath } from "../../util";

export const createMailbox = action({
  display: {
    label: "Create Mailbox",
    description:
      "Creates a new mailbox folder and sets up subscription for the created mailbox.",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      const data = await client.mailboxCreate(params.path);
      return { data };
    } finally {
      client.close();
    }
  },
  examplePerform: async (_context, { path }) => ({
    data: {
      ...createMailboxExamplePayload.data,
      path: normalizeMailboxPath(path),
    },
  }),
  inputs: createMailboxInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createMailboxOutputSchema,
  }),
  examplePayload: createMailboxExamplePayload,
});
