import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { INTENT_API_BASE } from "../constants";
import { selectTagExamplePayload } from "../examplePayloads/tags";
import { selectTagInputs } from "../inputs";
import { fetchPaginated } from "../utils";

export const selectTag = dataSource({
  display: {
    label: "Select Tag",
    description: "Select a tag defined in Catalyst Center.",
  },
  inputs: selectTagInputs,
  dataSourceType: "picklist",
  perform: async (_context, { connection }) => {
    const client = await createClient(connection);

    const tags = await fetchPaginated<{ id: string; name?: string }>(client, {
      path: `${INTENT_API_BASE}/tag`,
      fetchAll: true,
    });

    const result = tags.map<Element>((tag) => ({
      key: tag.id,
      label: tag.name || tag.id,
    }));

    return { result };
  },
  examplePayload: selectTagExamplePayload,
});
