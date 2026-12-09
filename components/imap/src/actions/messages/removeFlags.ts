import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { removeFlagsExamplePayload } from "../../examplePayloads";
import { removeFlagsInputs } from "../../inputs";
import { removeFlagsOutputSchema } from "../../outputSchemas";
import { assertFlagsValid, toFlagList } from "../../util";

export const removeFlags = action({
  display: {
    label: "Remove Flags From Message",
    description: "Remove existing flags from an existing message.",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const flags = toFlagList(params.flags);
    assertFlagsValid(flags);
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      await client.mailboxOpen(params.mailbox);
      const data = await client.messageFlagsRemove(params.range, flags, {
        uid: true,
      });
      if (!data) {
        throw new Error(
          `The server did not remove the flags from range "${params.range}" in mailbox "${params.mailbox}". The range may match no message, or the mailbox may be read-only.`,
        );
      }

      return { data };
    } finally {
      client.close();
    }
  },
  examplePerform: async () => removeFlagsExamplePayload,
  inputs: removeFlagsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: removeFlagsOutputSchema,
  }),
  examplePayload: removeFlagsExamplePayload,
});
