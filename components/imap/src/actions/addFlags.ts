import { action, outputSchema, util } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { addFlagsExamplePayload } from "../examplePayloads";
import { addFlagsInputs } from "../inputs/actions";
import { addFlagsOutputSchema } from "../outputSchemas";

export const addFlags = action({
  display: {
    label: "Add Flags",
    description: "Add new flags to an existing message",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      await client.mailboxOpen(params.mailbox);
      const data = await client.messageFlagsAdd(
        params.range,
        params.flags.map((flag) => util.types.toString(flag)),
        { uid: true },
      );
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
