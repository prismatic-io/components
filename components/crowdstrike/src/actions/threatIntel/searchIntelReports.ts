import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { searchIntelReportsExamplePayload } from "../../examplePayloads/threatIntel";
import { baseIntelParams, collectPaged } from "../../utils";
import { searchIntelReportsInputs } from "../../inputs";
import { searchIntelReportsOutputSchema } from "../../outputSchemas";
import { INTEL_COMBINED_REPORTS_V1 } from "../../constants";

export const searchIntelReports = action({
  display: {
    label: "Search Threat Intel Reports",
    description:
      "Search CrowdStrike Intelligence for published finished intelligence reports",
  },
  inputs: searchIntelReportsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: searchIntelReportsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    const { resources, meta } = await collectPaged(
      client,
      INTEL_COMBINED_REPORTS_V1,
      {
        ...baseIntelParams(params),
        fields: params.fields.length > 0 ? params.fields : undefined,
      },
      params.fetchAll,
    );

    return { data: { resources, meta } };
  },
  examplePerform: async () => searchIntelReportsExamplePayload,
  examplePayload: searchIntelReportsExamplePayload,
});
