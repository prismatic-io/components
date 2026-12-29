import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { updateHostGroupExamplePayload } from "../../examplePayloads/hostGroups";
import { updateHostGroupInputs } from "../../inputs";
import { hostGroupOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { compact, requireAnyUpdate } from "../../utils";
import { DEVICES_ENTITIES_HOST_GROUPS_V1 } from "../../constants";
import { getHostGroupExamplePayload } from "../../examplePayloads/hostGroups";

export const updateHostGroup = action({
  display: {
    label: "Update Host Group",
    description:
      "Change the name, description, or assignment rule of a host group",
  },
  inputs: updateHostGroupInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: hostGroupOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireAnyUpdate(
      params.name !== undefined ||
        params.description !== undefined ||
        params.assignmentRule !== undefined,
      [
        updateHostGroupInputs.name.label,
        updateHostGroupInputs.description.label,
        updateHostGroupInputs.assignmentRule.label,
      ],
    );

    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.patch<FalconResponse>(
      DEVICES_ENTITIES_HOST_GROUPS_V1,
      {
        resources: [
          {
            id: params.hostGroupId,
            name: params.name,
            description: params.description,
            assignment_rule: params.assignmentRule,
          },
        ],
      },
    );

    return { data };
  },
  examplePerform: async (_context, params) => ({
    data: {
      ...updateHostGroupExamplePayload.data,
      resources: [
        {
          ...(getHostGroupExamplePayload.data.resources?.[0] as Record<
            string,
            unknown
          >),
          ...compact({
            id: params.hostGroupId,
            name: params.name,
            description: params.description,
            assignment_rule: params.assignmentRule,
          }),
        },
      ],
    },
  }),
  examplePayload: updateHostGroupExamplePayload,
});
