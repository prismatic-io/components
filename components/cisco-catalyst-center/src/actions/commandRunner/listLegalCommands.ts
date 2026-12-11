import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { listLegalCommandsExamplePayload } from "../../examplePayloads/commandRunner";
import { listLegalCommandsInputs } from "../../inputs";
import { listLegalCommandsOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse } from "../../types";

export const listLegalCommands = action({
  display: {
    label: "List Legal Commands",
    description:
      "List the read-only CLI commands this Catalyst Center appliance permits Command Runner to execute.",
  },
  inputs: listLegalCommandsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listLegalCommandsOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => listLegalCommandsExamplePayload,
  perform: async (context, { connection }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<IntentApiResponse<string[]>>(
      `${INTENT_API_BASE}/network-device-poller/cli/legit-reads`,
    );

    return { data };
  },
  examplePayload: listLegalCommandsExamplePayload,
});
