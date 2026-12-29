import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { searchIntelIndicatorsExamplePayload } from "../../examplePayloads/threatIntel";
import { baseIntelParams, collectPaged } from "../../utils";
import { searchIntelIndicatorsInputs } from "../../inputs";
import { searchIntelIndicatorsOutputSchema } from "../../outputSchemas";
import { INTEL_COMBINED_INDICATORS_V1 } from "../../constants";

export const searchIntelIndicators = action({
  display: {
    label: "Search Threat Intel Indicators",
    description:
      "Search CrowdStrike Intelligence for indicators and their related actors and malware",
  },
  inputs: searchIntelIndicatorsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: searchIntelIndicatorsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    const { resources, meta } = await collectPaged(
      client,
      INTEL_COMBINED_INDICATORS_V1,
      {
        ...baseIntelParams(params),
        include_deleted: params.includeDeleted,
        include_relations: params.includeRelations,
      },
      params.fetchAll,
    );

    return { data: { resources, meta } };
  },
  examplePerform: async () => searchIntelIndicatorsExamplePayload,
  examplePayload: searchIntelIndicatorsExamplePayload,
});
