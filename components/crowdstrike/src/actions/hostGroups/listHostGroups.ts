import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listHostGroupsExamplePayload } from "../../examplePayloads/hostGroups";
import { collectPaged } from "../../utils";
import { listHostGroupsInputs } from "../../inputs";
import { listHostGroupsOutputSchema } from "../../outputSchemas";
import { DEVICES_COMBINED_HOST_GROUPS_V1 } from "../../constants";

export const listHostGroups = action({
  display: {
    label: "List Host Groups",
    description: "Search for host groups and return their full records",
  },
  inputs: listHostGroupsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listHostGroupsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    const { resources, meta } = await collectPaged(
      client,
      DEVICES_COMBINED_HOST_GROUPS_V1,
      {
        filter: params.filter,
        limit: params.pagination.limit,
        offset: params.pagination.offset,
        sort: params.sort,
      },
      params.fetchAll,
    );

    return { data: { resources, meta } };
  },
  examplePerform: async () => listHostGroupsExamplePayload,
  examplePayload: listHostGroupsExamplePayload,
});
