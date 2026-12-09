import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { CLOSED_UID_SET_PATTERN } from "../../constants";
import { deleteMessageExamplePayload } from "../../examplePayloads";
import { deleteMessageInputs } from "../../inputs";
import { deleteMessageOutputSchema } from "../../outputSchemas";

export const deleteMessage = action({
  display: {
    label: "Delete Message",
    description: "Delete an existing message.",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const uid = params.messageIndex.trim();
    if (!CLOSED_UID_SET_PATTERN.test(uid)) {
      throw new Error(
        `Message UID must be one or more UIDs, such as 5, 12,13 or 4:6, and cannot contain *. Received "${uid}".`,
      );
    }
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      await client.mailboxOpen(params.mailbox);
      const data = await client.messageDelete(uid, { uid: true });
      if (!data) {
        throw new Error(
          `The server did not delete message ${uid} in mailbox "${params.mailbox}". The UIDs may match no message, or the mailbox may be read-only.`,
        );
      }
      return { data };
    } finally {
      client.close();
    }
  },
  examplePerform: async () => deleteMessageExamplePayload,
  inputs: deleteMessageInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteMessageOutputSchema,
  }),
  examplePayload: deleteMessageExamplePayload,
});
