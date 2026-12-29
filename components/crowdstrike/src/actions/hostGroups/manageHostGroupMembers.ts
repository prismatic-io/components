import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { buildDeviceFilter, requireNonEmptyList } from "../../utils";
import { manageHostGroupMembersExamplePayload } from "../../examplePayloads/hostGroups";
import { manageHostGroupMembersInputs } from "../../inputs";
import { hostGroupOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { DEVICES_ENTITIES_HOST_GROUP_ACTIONS_V1 } from "../../constants";
import { getHostGroupExamplePayload } from "../../examplePayloads/hostGroups";

export const manageHostGroupMembers = action({
  display: {
    label: "Manage Host Group Members",
    description: "Add hosts to or remove hosts from a static host group",
  },
  inputs: manageHostGroupMembersInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: hostGroupOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(
      params.hostIds,
      manageHostGroupMembersInputs.hostIds.label,
    );
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.post<FalconResponse>(
      DEVICES_ENTITIES_HOST_GROUP_ACTIONS_V1,
      {
        ids: [params.hostGroupId],
        action_parameters: [
          { name: "filter", value: buildDeviceFilter(params.hostIds) },
        ],
      },
      { params: { action_name: params.action } },
    );

    return { data };
  },
  examplePerform: async (_context, params) => ({
    data: {
      ...manageHostGroupMembersExamplePayload.data,
      resources: [
        {
          ...(getHostGroupExamplePayload.data.resources?.[0] as Record<
            string,
            unknown
          >),
          id: params.hostGroupId,
        },
      ],
    },
  }),
  examplePayload: manageHostGroupMembersExamplePayload,
});
