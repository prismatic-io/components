import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { copyMessageExamplePayload } from "../examplePayloads";
import { copyMessageInputs } from "../inputs/actions";
import { copyMessageOutputSchema } from "../outputSchemas";
import { normalizeMailboxPath, toOptionalString } from "../util";

export const copyMessage = action({
  display: {
    label: "Copy Message",
    description: "Copies a message from one mailbox to another.",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      await client.mailboxOpen(params.mailbox);
      const data = await client.messageCopy(params.range, params.path, {
        uid: true,
      });
      if (data) {
        return {
          data: {
            ...data,
            uidValidity: toOptionalString(data.uidValidity),
            uidMap: data.uidMap ? Object.fromEntries(data.uidMap) : undefined,
          },
        };
      } else {
        throw new Error(
          "An error occurred copying the message. Check your message ID and that your destination inbox exists.",
        );
      }
    } finally {
      client.close();
    }
  },
  examplePerform: async (_context, { mailbox, path }) => ({
    data: {
      ...copyMessageExamplePayload.data,
      path: normalizeMailboxPath(mailbox),
      destination: normalizeMailboxPath(path),
    },
  }),
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: copyMessageOutputSchema,
  }),
  examplePayload: copyMessageExamplePayload,
  inputs: copyMessageInputs,
});
