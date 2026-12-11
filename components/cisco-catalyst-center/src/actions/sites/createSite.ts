import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE, SITE_TYPE_BODY_KEY, SiteType } from "../../constants";
import { createSiteExamplePayload } from "../../examplePayloads/sites";
import { createSiteInputs } from "../../inputs";
import { createSiteOutputSchema } from "../../outputSchemas";
import type { ExecutionReference } from "../../types";

export const createSite = action({
  display: {
    label: "Create Site",
    description:
      "Create an area, building, or floor in the Catalyst Center site hierarchy. Catalyst Center runs this asynchronously and returns an execution ID rather than a task ID; poll Get Execution Status with that ID to learn whether the site was created.",
  },
  inputs: createSiteInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createSiteOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => createSiteExamplePayload,
  perform: async (context, { connection, siteDetails }) => {
    const client = await createClient(connection, context.debug.enabled);

    const { configuration, values } = siteDetails;
    const siteType = SITE_TYPE_BODY_KEY[configuration] ?? SiteType.Area;
    const body = {
      type: siteType,
      site: { [siteType]: values },
    };

    const { data } = await client.post<ExecutionReference>(
      `${INTENT_API_BASE}/site`,
      body,
    );

    return { data };
  },
  examplePayload: createSiteExamplePayload,
});
