import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { requireNonEmptyList } from "../../utils";
import { getRemediationsExamplePayload } from "../../examplePayloads/vulnerabilities";
import { getRemediationsInputs } from "../../inputs";
import { getRemediationsOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { SPOTLIGHT_ENTITIES_REMEDIATIONS_V2 } from "../../constants";

export const getRemediations = action({
  display: {
    label: "Get Remediations",
    description:
      "Retrieve the remediation steps referenced by Spotlight vulnerability records",
  },
  inputs: getRemediationsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getRemediationsOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    requireNonEmptyList(
      params.remediationIds,
      getRemediationsInputs.remediationIds.label,
    );
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get<FalconResponse>(
      SPOTLIGHT_ENTITIES_REMEDIATIONS_V2,
      { params: { ids: params.remediationIds } },
    );

    return { data };
  },
  examplePayload: getRemediationsExamplePayload,
});
