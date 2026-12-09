import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { setFlagsExamplePayload } from "../../examplePayloads";
import { setFlagsInputs } from "../../inputs";
import { setFlagsOutputSchema } from "../../outputSchemas";
import { assertFlagsAccepted, toFlagList } from "../../util";

export const setFlags = action({
  display: {
    label: "Set Flags",
    description:
      "Replace the flags on messages in a UID range with the given flags.",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const flags = toFlagList(params.flags);
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      await client.mailboxOpen(params.mailbox);
      assertFlagsAccepted(client, params.mailbox, flags);
      const data = await client.messageFlagsSet(params.range, flags, {
        uid: true,
      });
      if (!data) {
        throw new Error(
          `The server did not set the flags on range "${params.range}" in mailbox "${params.mailbox}". The range may match no message, or the mailbox may be read-only.`,
        );
      }

      return {
        data,
      };
    } finally {
      client.close();
    }
  },
  examplePerform: async () => setFlagsExamplePayload,
  inputs: setFlagsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: setFlagsOutputSchema,
  }),
  examplePayload: setFlagsExamplePayload,
});
