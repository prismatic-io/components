import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { deleteMessageExamplePayload } from "../examplePayloads";
import { deleteMessageInputs } from "../inputs/actions";
import { deleteMessageOutputSchema } from "../outputSchemas";

export const deleteMessage = action({
  display: {
    label: "Delete Message",
    description: "Delete an existing message",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      await client.mailboxOpen(params.mailbox);
      const data = await client.messageDelete(params.messageIndex, {
        uid: true,
      });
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
