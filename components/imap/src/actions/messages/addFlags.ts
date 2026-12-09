import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { addFlagsExamplePayload } from "../../examplePayloads";
import { addFlagsInputs } from "../../inputs";
import { addFlagsOutputSchema } from "../../outputSchemas";
import { assertFlagsAccepted, toFlagList } from "../../util";

export const addFlags = action({
  display: {
    label: "Add Flags",
    description: "Add new flags to an existing message.",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const flags = toFlagList(params.flags);
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      await client.mailboxOpen(params.mailbox);
      assertFlagsAccepted(client, params.mailbox, flags);
      const data = await client.messageFlagsAdd(params.range, flags, {
        uid: true,
      });
      if (!data) {
        throw new Error(
          `The server did not add the flags to range "${params.range}" in mailbox "${params.mailbox}". The range may match no message, or the mailbox may be read-only.`,
        );
      }
      return { data };
    } finally {
      client.close();
    }
  },
  examplePerform: async () => addFlagsExamplePayload,
  inputs: addFlagsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: addFlagsOutputSchema,
  }),
  examplePayload: addFlagsExamplePayload,
});
