import { action, outputSchema } from "@prismatic-io/spectral";
import { createOpsManagementClient } from "../../client";
import { listOpsSchedulesExamplePayload } from "../../examplePayloads";
import { listOpsSchedulesInputs } from "../../inputs";
import { listOpsSchedulesOutputSchema } from "../../outputSchemas";
import type { OpsScheduleSummary } from "../../types";
import { getOpsPaginatedData } from "../../util";

export const listOpsSchedules = action({
  display: {
    label: "List Ops Schedules",
    description: "Returns all on-call schedules configured in JSM Ops.",
  },
  inputs: listOpsSchedulesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listOpsSchedulesOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      fetchAll,
      scheduleQuery,
      schedulePagination,
      additionalQueryParams,
    },
  ) => {
    const { client } = await createOpsManagementClient(
      connection,
      context.debug.enabled,
    );
    const { data } = await getOpsPaginatedData<OpsScheduleSummary>(
      client,
      "/v1/schedules",
      fetchAll,
      {
        params: {
          ...additionalQueryParams,
          query: scheduleQuery,
          offset: schedulePagination.scheduleOffset,
          size: schedulePagination.scheduleSize,
        },
      },
    );
    return { data };
  },
  examplePerform: async () => listOpsSchedulesExamplePayload,
  examplePayload: listOpsSchedulesExamplePayload,
});
