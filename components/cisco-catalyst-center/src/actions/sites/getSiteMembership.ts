import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getSiteMembershipExamplePayload } from "../../examplePayloads/sites";
import { getSiteMembershipInputs } from "../../inputs";
import { getSiteMembershipOutputSchema } from "../../outputSchemas";
import type { SiteMembership } from "../../types";

export const getSiteMembership = action({
  display: {
    label: "Get Site Membership",
    description:
      "List the devices assigned to a site and to every site beneath it in the hierarchy.",
  },
  inputs: getSiteMembershipInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getSiteMembershipOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => getSiteMembershipExamplePayload,
  perform: async (context, { connection, siteId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<SiteMembership>(
      `${INTENT_API_BASE}/membership/${encodeURIComponent(siteId)}`,
    );

    return { data };
  },
  examplePayload: getSiteMembershipExamplePayload,
});
