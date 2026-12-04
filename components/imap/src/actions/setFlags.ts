import { action, outputSchema, util } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { setFlagsExamplePayload } from "../examplePayloads";
import { setFlagsInputs } from "../inputs/actions";
import { setFlagsOutputSchema } from "../outputSchemas";

export const setFlags = action({
  display: {
    label: "Set Flags",
    description:
      "Replace the flags on messages in a UID range with the given flags.",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const flags = params.flags.map((flag) => util.types.toString(flag));
    if (!flags.some((flag) => flag.trim())) {
      throw new Error("Flags must contain at least one flag, such as \\Seen.");
    }
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      await client.mailboxOpen(params.mailbox);
      const data = await client.messageFlagsSet(params.range, flags, {
        uid: true,
      });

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
