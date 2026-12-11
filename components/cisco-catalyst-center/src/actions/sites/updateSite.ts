import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE, SITE_TYPE_BODY_KEY, SiteType } from "../../constants";
import { updateSiteExamplePayload } from "../../examplePayloads/sites";
import { updateSiteInputs } from "../../inputs";
import { updateSiteOutputSchema } from "../../outputSchemas";
import type { UpdateSiteResponse } from "../../types";

export const updateSite = action({
  display: {
    label: "Update Site",
    description:
      "Update an existing area, building, or floor. Catalyst Center runs this asynchronously and returns a result envelope rather than the updated site.",
  },
  inputs: updateSiteInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateSiteOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => updateSiteExamplePayload,
  perform: async (context, { connection, siteId, siteDetails }) => {
    const client = await createClient(connection, context.debug.enabled);

    const { configuration, values } = siteDetails;
    const siteType = SITE_TYPE_BODY_KEY[configuration] ?? SiteType.Area;
    const body = {
      type: siteType,
      site: { [siteType]: values },
    };

    const { data } = await client.put<UpdateSiteResponse>(
      `${INTENT_API_BASE}/site/${encodeURIComponent(siteId)}`,
      body,
    );

    return { data };
  },
  examplePayload: updateSiteExamplePayload,
});
