import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getTagMembersExamplePayload } from "../../examplePayloads/tags";
import { getTagMembersInputs } from "../../inputs";
import { getTagMembersOutputSchema } from "../../outputSchemas";
import type { TagMember } from "../../types";
import { fetchPaginated } from "../../utils";

export const getTagMembers = action({
  display: {
    label: "Get Tag Members",
    description: "List the devices or interfaces that carry a given tag.",
  },
  inputs: getTagMembersInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getTagMembersOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => getTagMembersExamplePayload,
  perform: async (
    context,
    { connection, tagId, memberType, fetchAll, pagination },
  ) => {
    const client = await createClient(connection, context.debug.enabled);

    const members = await fetchPaginated<TagMember>(client, {
      path: `${INTENT_API_BASE}/tag/${encodeURIComponent(tagId)}/member`,
      params: { memberType },
      fetchAll,
      offset: pagination?.offset,
      limit: pagination?.limit,
    });

    return { data: { response: members } };
  },
  examplePayload: getTagMembersExamplePayload,
});
