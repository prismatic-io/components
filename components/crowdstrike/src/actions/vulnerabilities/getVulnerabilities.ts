import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { requireNonEmptyList } from "../../utils";
import { getVulnerabilitiesExamplePayload } from "../../examplePayloads/vulnerabilities";
import { getVulnerabilitiesInputs } from "../../inputs";
import { getVulnerabilitiesOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { SPOTLIGHT_ENTITIES_VULNERABILITIES_V2 } from "../../constants";

export const getVulnerabilities = action({
  display: {
    label: "Get Vulnerabilities",
    description:
      "Retrieve the full records for specific Spotlight vulnerabilities",
  },
  inputs: getVulnerabilitiesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getVulnerabilitiesOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    requireNonEmptyList(
      params.vulnerabilityIds,
      getVulnerabilitiesInputs.vulnerabilityIds.label,
    );
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get<FalconResponse>(
      SPOTLIGHT_ENTITIES_VULNERABILITIES_V2,
      { params: { ids: params.vulnerabilityIds } },
    );

    return { data };
  },
  examplePayload: getVulnerabilitiesExamplePayload,
});
