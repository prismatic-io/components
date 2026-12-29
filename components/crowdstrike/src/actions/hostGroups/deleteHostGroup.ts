import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { requireNonEmptyList } from "../../utils";
import { deleteHostGroupExamplePayload } from "../../examplePayloads/hostGroups";
import { deleteHostGroupInputs } from "../../inputs";
import { deleteHostGroupOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { DEVICES_ENTITIES_HOST_GROUPS_V1 } from "../../constants";

export const deleteHostGroup = action({
  display: {
    label: "Delete Host Group",
    description: "Permanently delete host groups",
  },
  inputs: deleteHostGroupInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteHostGroupOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(
      params.hostGroupIds,
      deleteHostGroupInputs.hostGroupIds.label,
    );
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.delete<FalconResponse>(
      DEVICES_ENTITIES_HOST_GROUPS_V1,
      { params: { ids: params.hostGroupIds } },
    );

    return { data };
  },
  examplePerform: async (_context, params) => ({
    data: {
      ...deleteHostGroupExamplePayload.data,
      resources: params.hostGroupIds,
    },
  }),
  examplePayload: deleteHostGroupExamplePayload,
});
