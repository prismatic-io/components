import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { INTENT_API_BASE } from "../constants";
import { selectSiteExamplePayload } from "../examplePayloads/sites";
import { selectSiteInputs } from "../inputs";
import type { Site } from "../types";
import { fetchPaginated } from "../utils";

export const selectSite = dataSource({
  display: {
    label: "Select Site",
    description: "Select a site from the Catalyst Center site hierarchy.",
  },
  inputs: selectSiteInputs,
  dataSourceType: "picklist",
  perform: async (_context, { connection }) => {
    const client = await createClient(connection);

    const sites = await fetchPaginated<Site>(client, {
      path: `${INTENT_API_BASE}/site`,
      fetchAll: true,
    });

    const result = sites.map<Element>((site) => ({
      key: site.id,
      label: site.siteNameHierarchy || site.name || site.id,
    }));

    return { result };
  },
  examplePayload: selectSiteExamplePayload,
});
