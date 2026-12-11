import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { listTagsExamplePayload } from "../../examplePayloads/tags";
import { listTagsInputs } from "../../inputs";
import { listTagsOutputSchema } from "../../outputSchemas";
import type { TagRecord } from "../../types";
import { fetchPaginated } from "../../utils";

export const listTags = action({
  display: {
    label: "List Tags",
    description:
      "List the tags defined in Catalyst Center, optionally narrowed by name.",
  },
  inputs: listTagsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listTagsOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => listTagsExamplePayload,
  perform: async (
    context,
    { connection, fetchAll, pagination, name, sortBy, order },
  ) => {
    const client = await createClient(connection, context.debug.enabled);

    const tags = await fetchPaginated<TagRecord>(client, {
      path: `${INTENT_API_BASE}/tag`,
      params: { name, sortBy, order },
      fetchAll,
      offset: pagination?.offset,
      limit: pagination?.limit,
    });

    return { data: { response: tags } };
  },
  examplePayload: listTagsExamplePayload,
});
