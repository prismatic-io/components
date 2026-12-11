import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getIssueEnrichmentDetailsExamplePayload } from "../../examplePayloads/assurance";
import { getIssueEnrichmentDetailsInputs } from "../../inputs";
import { getIssueEnrichmentDetailsOutputSchema } from "../../outputSchemas";
import type { IssueEnrichmentResponse } from "../../types";

export const getIssueEnrichmentDetails = action({
  display: {
    label: "Get Issue Enrichment Details",
    description:
      "Retrieve the full details of an issue, including its impacted hosts and the actions Catalyst Center suggests to resolve it.",
  },
  inputs: getIssueEnrichmentDetailsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getIssueEnrichmentDetailsOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => getIssueEnrichmentDetailsExamplePayload,
  perform: async (context, { connection, entityType, entityValue }) => {
    const client = await createClient(connection, context.debug.enabled);

    const { data } = await client.get<IssueEnrichmentResponse>(
      `${INTENT_API_BASE}/issue-enrichment-details`,
      {
        headers: {
          entity_type: entityType,
          entity_value: entityValue,
          __persistbapioutput: "true",
        } as Record<string, string>,
      },
    );

    return { data };
  },
  examplePayload: getIssueEnrichmentDetailsExamplePayload,
});
