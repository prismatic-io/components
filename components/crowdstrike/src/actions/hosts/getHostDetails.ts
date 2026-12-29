import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient, partialSuccessOf } from "../../client";
import { requireNonEmptyList } from "../../utils";
import { getHostDetailsExamplePayload } from "../../examplePayloads/hosts";
import { getHostDetailsInputs } from "../../inputs";
import { getHostDetailsOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { DEVICES_ENTITIES_DEVICES_V2 } from "../../constants";

export const getHostDetails = action({
  display: {
    label: "Get Host Details",
    description: "Retrieve the full device records for specific hosts",
  },
  inputs: getHostDetailsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getHostDetailsOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    requireNonEmptyList(params.hostIds, getHostDetailsInputs.hostIds.label);
    const client = await createClient(params.connection, context.debug.enabled);
    const data = await client
      .get<FalconResponse>(DEVICES_ENTITIES_DEVICES_V2, {
        params: { ids: params.hostIds },
      })
      .then(
        (response) => response.data,
        (error) => {
          const partial = partialSuccessOf(error);
          if (!partial) throw error;
          return partial.data;
        },
      );

    return { data };
  },
  examplePayload: getHostDetailsExamplePayload,
});
