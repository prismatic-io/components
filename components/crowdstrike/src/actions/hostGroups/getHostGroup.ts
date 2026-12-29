import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { requireNonEmptyList } from "../../utils";
import { getHostGroupExamplePayload } from "../../examplePayloads/hostGroups";
import { getHostGroupInputs } from "../../inputs";
import { hostGroupOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { DEVICES_ENTITIES_HOST_GROUPS_V1 } from "../../constants";

export const getHostGroup = action({
  display: {
    label: "Get Host Group",
    description: "Retrieve the full records for specific host groups",
  },
  inputs: getHostGroupInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: hostGroupOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    requireNonEmptyList(
      params.hostGroupIds,
      getHostGroupInputs.hostGroupIds.label,
    );
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get<FalconResponse>(
      DEVICES_ENTITIES_HOST_GROUPS_V1,
      { params: { ids: params.hostGroupIds } },
    );

    return { data };
  },
  examplePayload: getHostGroupExamplePayload,
});
