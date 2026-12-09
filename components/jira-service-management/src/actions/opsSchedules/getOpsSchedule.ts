import { action, outputSchema } from "@prismatic-io/spectral";
import { createOpsManagementClient } from "../../client";
import { getOpsScheduleExamplePayload } from "../../examplePayloads";
import { getOpsScheduleInputs } from "../../inputs";
import { getOpsScheduleOutputSchema } from "../../outputSchemas";

export const getOpsSchedule = action({
  display: {
    label: "Get Ops Schedule",
    description: "Returns a single Ops schedule by ID.",
  },
  inputs: getOpsScheduleInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getOpsScheduleOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, scheduleId }) => {
    const { client } = await createOpsManagementClient(
      connection,
      context.debug.enabled,
    );
    const { data } = await client.get(`/v1/schedules/${scheduleId}`);
    return { data };
  },
  examplePayload: getOpsScheduleExamplePayload,
});
