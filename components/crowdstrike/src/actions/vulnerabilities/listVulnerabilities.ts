import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listVulnerabilitiesExamplePayload } from "../../examplePayloads/vulnerabilities";
import { collectPagedByToken } from "../../utils";
import { listVulnerabilitiesInputs } from "../../inputs";
import { listVulnerabilitiesOutputSchema } from "../../outputSchemas";
import { SPOTLIGHT_COMBINED_VULNERABILITIES_V1 } from "../../constants";

export const listVulnerabilities = action({
  display: {
    label: "List Vulnerabilities",
    description:
      "Search Spotlight vulnerability records and return their full details",
  },
  inputs: listVulnerabilitiesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listVulnerabilitiesOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    const { resources, meta } = await collectPagedByToken(
      client,
      SPOTLIGHT_COMBINED_VULNERABILITIES_V1,
      {
        filter: params.filter,
        limit: params.pagination.limit,
        after: params.pagination.after,
        sort: params.sort,
        facet: params.facet.length > 0 ? params.facet : undefined,
      },
      params.fetchAll,
    );

    return { data: { resources, meta } };
  },
  examplePerform: async () => listVulnerabilitiesExamplePayload,
  examplePayload: listVulnerabilitiesExamplePayload,
});
