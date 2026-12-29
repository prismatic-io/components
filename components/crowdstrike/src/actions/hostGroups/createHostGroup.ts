import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createHostGroupExamplePayload } from "../../examplePayloads/hostGroups";
import { createHostGroupInputs } from "../../inputs";
import { hostGroupOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { compact } from "../../utils";
import {
  DEVICES_ENTITIES_HOST_GROUPS_V1,
  HOST_GROUP_TYPE,
} from "../../constants";
import { getHostGroupExamplePayload } from "../../examplePayloads/hostGroups";

export const createHostGroup = action({
  display: {
    label: "Create Host Group",
    description: "Create a static or dynamic host group",
  },
  inputs: createHostGroupInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: hostGroupOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    if (
      params.groupType === HOST_GROUP_TYPE.DYNAMIC &&
      !params.assignmentRule
    ) {
      throw new Error(
        "An assignment rule is required when the group type is Dynamic. Static groups take an explicit member list instead.",
      );
    }

    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.post<FalconResponse>(
      DEVICES_ENTITIES_HOST_GROUPS_V1,
      {
        resources: [
          {
            name: params.name,
            group_type: params.groupType,
            description: params.description,
            assignment_rule:
              params.groupType === HOST_GROUP_TYPE.DYNAMIC
                ? params.assignmentRule
                : undefined,
          },
        ],
      },
    );

    return { data };
  },
  examplePerform: async (_context, params) => ({
    data: {
      ...createHostGroupExamplePayload.data,
      resources: [
        {
          ...(getHostGroupExamplePayload.data.resources?.[0] as Record<
            string,
            unknown
          >),
          ...compact({
            name: params.name,
            group_type: params.groupType,
            description: params.description,
            assignment_rule:
              params.groupType === HOST_GROUP_TYPE.DYNAMIC
                ? params.assignmentRule
                : "",
          }),
        },
      ],
    },
  }),
  examplePayload: createHostGroupExamplePayload,
});
