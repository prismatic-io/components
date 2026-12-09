import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getStatusExamplePayload } from "../../examplePayloads";
import { getStatusInputs } from "../../inputs";
import { getStatusOutputSchema } from "../../outputSchemas";

export const getStatus = action({
  display: {
    label: "Get Mailbox Status",
    description: "Returns the status of a mailbox's properties.",
  },
  performSafety: "safe",
  perform: async (context, params) => {
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      const mailbox = params.mailbox;
      const status = await client.status(mailbox, {
        unseen: true,
        messages: true,
        highestModseq: true,
        recent: true,
        uidNext: true,
        uidValidity: true,
      });
      if (!status) {
        throw new Error(`Could not read the status of mailbox "${mailbox}".`);
      }
      return {
        data: JSON.parse(
          JSON.stringify(status, (_key, value) =>
            typeof value === "bigint" ? value.toString() : value,
          ),
        ),
      };
    } finally {
      client.close();
    }
  },
  inputs: getStatusInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getStatusOutputSchema,
  }),
  examplePayload: getStatusExamplePayload,
});
