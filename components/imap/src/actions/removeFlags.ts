import { action, outputSchema, util } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { removeFlagsExamplePayload } from "../examplePayloads";
import { removeFlagsInputs } from "../inputs/actions";
import { removeFlagsOutputSchema } from "../outputSchemas";

export const removeFlags = action({
  display: {
    label: "Remove Flags From Message",
    description: "Remove existing flags from an existing message",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      await client.mailboxOpen(params.mailbox);

      const data = await client.messageFlagsRemove(
        params.range,
        params.flags.map((flag) => util.types.toString(flag)),
        { uid: true },
      );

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
