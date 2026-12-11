import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { addMembersToTagExamplePayload } from "../../examplePayloads/tags";
import { addMembersToTagInputs } from "../../inputs";
import { addMembersToTagOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, TaskReference } from "../../types";
import { requireNonEmptyList } from "../../utils";

export const addMembersToTag = action({
  display: {
    label: "Add Members to Tag",
    description:
      "Add devices or interfaces to a tag. Catalyst Center runs this asynchronously and returns a task ID.",
  },
  inputs: addMembersToTagInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: addMembersToTagOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => addMembersToTagExamplePayload,
  perform: async (context, { connection, tagId, memberType, memberIds }) => {
    requireNonEmptyList(memberIds, "Member IDs");
    const client = await createClient(connection, context.debug.enabled);

    const { data } = await client.post<IntentApiResponse<TaskReference>>(
      `${INTENT_API_BASE}/tag/${encodeURIComponent(tagId)}/member`,
      { [memberType]: memberIds },
    );

    return { data };
  },
  examplePayload: addMembersToTagExamplePayload,
});
