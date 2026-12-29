import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { searchIntelActorsExamplePayload } from "../../examplePayloads/threatIntel";
import { baseIntelParams, collectPaged } from "../../utils";
import { searchIntelActorsInputs } from "../../inputs";
import { searchIntelActorsOutputSchema } from "../../outputSchemas";
import { INTEL_COMBINED_ACTORS_V1 } from "../../constants";

export const searchIntelActors = action({
  display: {
    label: "Search Threat Intel Actors",
    description:
      "Search CrowdStrike Intelligence for tracked adversaries and their attributes",
  },
  inputs: searchIntelActorsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: searchIntelActorsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    const { resources, meta } = await collectPaged(
      client,
      INTEL_COMBINED_ACTORS_V1,
      {
        ...baseIntelParams(params),
        fields: params.fields.length > 0 ? params.fields : undefined,
      },
      params.fetchAll,
    );

    return { data: { resources, meta } };
  },
  examplePerform: async () => searchIntelActorsExamplePayload,
  examplePayload: searchIntelActorsExamplePayload,
});
