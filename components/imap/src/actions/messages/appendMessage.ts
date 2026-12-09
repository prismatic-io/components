import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { appendMessageExamplePayload } from "../../examplePayloads";
import { appendMessageInputs } from "../../inputs";
import { appendMessageOutputSchema } from "../../outputSchemas";
import { normalizeMailboxPath } from "../../util";

export const appendMessage = action({
  display: {
    label: "Append Message",
    description: "Appends a new message to an existing mailbox.",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      const data = await client.append(
        params.path,
        Buffer.from(params.content),
      );
      if (!data) {
        throw new Error(
          `The server did not append the message to mailbox "${params.path}". The mailbox may not exist or may be read-only.`,
        );
      }
      return {
        data: JSON.parse(
          JSON.stringify(data, (_key, value) =>
            typeof value === "bigint" ? value.toString() : value,
          ),
        ),
      };
    } finally {
      client.close();
    }
  },
  examplePerform: async (_context, { path }) => ({
    data: {
      ...appendMessageExamplePayload.data,
      destination: normalizeMailboxPath(path),
    },
  }),
  inputs: appendMessageInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: appendMessageOutputSchema,
  }),
  examplePayload: appendMessageExamplePayload,
});
