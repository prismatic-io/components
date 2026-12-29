import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listHostGroupMembersExamplePayload } from "../../examplePayloads/hostGroups";
import { collectPaged } from "../../utils";
import { listHostGroupMembersInputs } from "../../inputs";
import { listHostGroupMembersOutputSchema } from "../../outputSchemas";
import { DEVICES_COMBINED_HOST_GROUP_MEMBERS_V1 } from "../../constants";

export const listHostGroupMembers = action({
  display: {
    label: "List Host Group Members",
    description: "Return the full device records of the hosts in a host group",
  },
  inputs: listHostGroupMembersInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listHostGroupMembersOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    const { resources, meta } = await collectPaged(
      client,
      DEVICES_COMBINED_HOST_GROUP_MEMBERS_V1,
      {
        id: params.hostGroupId,
        filter: params.filter,
        limit: params.pagination.limit,
        offset: params.pagination.offset,
        sort: params.sort,
      },
      params.fetchAll,
    );

    return { data: { resources, meta } };
  },
  examplePerform: async () => listHostGroupMembersExamplePayload,
  examplePayload: listHostGroupMembersExamplePayload,
});
