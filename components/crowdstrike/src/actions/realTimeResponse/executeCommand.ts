import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { executeCommandExamplePayload } from "../../examplePayloads/realTimeResponse";
import { executeCommandInputs } from "../../inputs";
import { executeCommandOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { REAL_TIME_RESPONSE_ENTITIES_COMMAND_V1 } from "../../constants";

export const executeCommand = action({
  display: {
    label: "Execute RTR Command",
    description:
      "Run a read-only Real Time Response command in an open session",
    directions:
      "Commands run asynchronously. Use Check RTR Command Status with the returned cloud request ID to collect the output.",
  },
  inputs: executeCommandInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: executeCommandOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const firstWord = params.commandString.trim().split(/\s+/)[0];
    if (firstWord !== params.baseCommand) {
      throw new Error(
        `The command string must begin with the base command. Base Command is "${params.baseCommand}" but Command String begins with "${firstWord}".`,
      );
    }

    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.post<FalconResponse>(
      REAL_TIME_RESPONSE_ENTITIES_COMMAND_V1,
      {
        session_id: params.sessionId,
        base_command: params.baseCommand,
        command_string: params.commandString,
      },
    );

    return { data };
  },
  examplePerform: async (_context, params) => {
    const [command] = (executeCommandExamplePayload.data.resources ??
      []) as Record<string, string>[];

    return {
      data: {
        ...executeCommandExamplePayload.data,
        resources: [{ ...command, session_id: params.sessionId }],
      },
    };
  },
  examplePayload: executeCommandExamplePayload,
});
