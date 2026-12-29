import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listHostsExamplePayload } from "../../examplePayloads/hosts";
import { collectPagedByToken } from "../../utils";
import { listHostsInputs } from "../../inputs";
import { listHostsOutputSchema } from "../../outputSchemas";
import {
  DEVICE_PAGE_CURSOR,
  DEVICES_COMBINED_DEVICES_V1,
} from "../../constants";

export const listHosts = action({
  display: {
    label: "List Hosts",
    description: "Search for hosts and return their full device records",
  },
  inputs: listHostsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listHostsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    const { resources, meta } = await collectPagedByToken(
      client,
      DEVICES_COMBINED_DEVICES_V1,
      {
        filter: params.filter,
        limit: params.pagination.limit,
        offset: params.pagination.offset,
        sort: params.sort,
        fields: params.fields.length > 0 ? params.fields : undefined,
      },
      params.fetchAll,
      DEVICE_PAGE_CURSOR,
    );

    return { data: { resources, meta } };
  },
  examplePerform: async () => listHostsExamplePayload,
  examplePayload: listHostsExamplePayload,
});
