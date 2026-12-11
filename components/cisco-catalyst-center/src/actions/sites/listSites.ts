import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { listSitesExamplePayload } from "../../examplePayloads/sites";
import { listSitesInputs } from "../../inputs";
import { listSitesOutputSchema } from "../../outputSchemas";
import type { Site } from "../../types";
import { fetchPaginated } from "../../utils";

export const listSites = action({
  display: {
    label: "List Sites",
    description:
      "List the areas, buildings, and floors in the Catalyst Center site hierarchy, optionally narrowed to one site or one site type.",
  },
  inputs: listSitesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listSitesOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => listSitesExamplePayload,
  perform: async (
    context,
    { connection, fetchAll, pagination, siteName, siteId, siteType },
  ) => {
    const client = await createClient(connection, context.debug.enabled);

    const sites = await fetchPaginated<Site>(client, {
      path: `${INTENT_API_BASE}/site`,
      params: { name: siteName, siteId, type: siteType },
      fetchAll,
      offset: pagination?.offset,
      limit: pagination?.limit,
    });

    return { data: { response: sites } };
  },
  examplePayload: listSitesExamplePayload,
});
