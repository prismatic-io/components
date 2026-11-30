import { action, outputSchema } from "@prismatic-io/spectral";
import { pingOutputSchema } from "../../outputSchemas";
import { pingExamplePayload } from "../../examplePayloads";
import { createClient } from "../../client";
import { pingInputs } from "../../inputs";

export const ping = action({
  display: {
    label: "Ping",
    description: "Send a ping to determine the status of the Mailchimp servers",
  },
  examplePayload: pingExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: pingOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get("/ping");
    return { data };
  },
  inputs: pingInputs,
});

export default ping;
