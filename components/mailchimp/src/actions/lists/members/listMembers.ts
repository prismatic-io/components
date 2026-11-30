import { action, outputSchema } from "@prismatic-io/spectral";
import { listMembersOutputSchema } from "../../../outputSchemas";
import { listMembersExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { listMembersInputs } from "../../../inputs";
import { paginatedRequest } from "../../../utils/pagination";

export const listMembers = action({
  display: {
    label: "List Members",
    description: "Get information about members in a specific Mailchimp list",
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listMembersOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    return paginatedRequest({
      client,
      endpoint: `/lists/${params.listId}/members`,
      dataKey: "members",
      fetchAll: params.fetchAll,
      count: params.pagination?.count,
      offset: params.pagination?.offset,
    });
  },
  examplePerform: async () => listMembersExamplePayload,
  inputs: listMembersInputs,
  examplePayload: listMembersExamplePayload,
});

export default listMembers;
