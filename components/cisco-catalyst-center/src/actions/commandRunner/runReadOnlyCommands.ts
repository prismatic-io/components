import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { runReadOnlyCommandsExamplePayload } from "../../examplePayloads/commandRunner";
import { runReadOnlyCommandsInputs } from "../../inputs";
import { runReadOnlyCommandsOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, TaskReference } from "../../types";
import { requireNonEmptyList } from "../../utils";

export const runReadOnlyCommands = action({
  display: {
    label: "Run Read-Only Commands",
    description:
      "Run read-only CLI commands against one or more devices. Catalyst Center runs this asynchronously and returns a task ID; the command output is retrieved through the file referenced by the completed task.",
  },
  inputs: runReadOnlyCommandsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: runReadOnlyCommandsOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => runReadOnlyCommandsExamplePayload,
  perform: async (
    context,
    { connection, commands, deviceUuids, name, description, timeout },
  ) => {
    requireNonEmptyList(commands, "Commands");
    requireNonEmptyList(deviceUuids, "Device IDs");
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.post<IntentApiResponse<TaskReference>>(
      `${INTENT_API_BASE}/network-device-poller/cli/read-request`,
      { commands, deviceUuids, name, description, timeout },
    );

    return { data };
  },
  examplePayload: runReadOnlyCommandsExamplePayload,
});
