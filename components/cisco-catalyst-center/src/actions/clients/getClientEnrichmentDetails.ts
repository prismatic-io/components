import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getClientEnrichmentDetailsExamplePayload } from "../../examplePayloads/clients";
import { getClientEnrichmentDetailsInputs } from "../../inputs";
import { getClientEnrichmentDetailsOutputSchema } from "../../outputSchemas";
import type { ClientEnrichmentDetail } from "../../types";

export const getClientEnrichmentDetails = action({
  display: {
    label: "Get Client Enrichment Details",
    description:
      "Retrieve a client's user details, the devices it is connected to, and the assurance issues affecting it.",
  },
  inputs: getClientEnrichmentDetailsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getClientEnrichmentDetailsOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => getClientEnrichmentDetailsExamplePayload,
  perform: async (
    context,
    { connection, entityType, entityValue, issueCategory },
  ) => {
    const client = await createClient(connection, context.debug.enabled);

    const { data } = await client.get<ClientEnrichmentDetail[]>(
      `${INTENT_API_BASE}/client-enrichment-details`,
      {
        headers: {
          entity_type: entityType,
          entity_value: entityValue,
          issueCategory,
          __persistbapioutput: "true",
        } as Record<string, string>,
      },
    );

    return { data };
  },
  examplePayload: getClientEnrichmentDetailsExamplePayload,
});
