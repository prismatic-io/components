import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { requireNonEmptyList } from "../../utils";
import { getIocExamplePayload } from "../../examplePayloads/iocs";
import { getIocInputs } from "../../inputs";
import { iocOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { IOCS_ENTITIES_INDICATORS_V1 } from "../../constants";

export const getIoc = action({
  display: {
    label: "Get Custom Indicators",
    description: "Retrieve the full records for specific custom indicators",
  },
  inputs: getIocInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: iocOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    requireNonEmptyList(params.iocIds, getIocInputs.iocIds.label);
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get<FalconResponse>(
      IOCS_ENTITIES_INDICATORS_V1,
      { params: { ids: params.iocIds } },
    );

    return { data };
  },
  examplePayload: getIocExamplePayload,
});
