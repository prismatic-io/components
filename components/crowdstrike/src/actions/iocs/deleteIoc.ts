import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { requireNonEmptyList } from "../../utils";
import { deleteIocExamplePayload } from "../../examplePayloads/iocs";
import { deleteIocInputs } from "../../inputs";
import { deleteIocOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { IOCS_ENTITIES_INDICATORS_V1 } from "../../constants";

export const deleteIoc = action({
  display: {
    label: "Delete Custom Indicators",
    description: "Permanently remove custom indicators of compromise",
  },
  inputs: deleteIocInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteIocOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(params.iocIds, deleteIocInputs.iocIds.label);
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.delete<FalconResponse>(
      IOCS_ENTITIES_INDICATORS_V1,
      {
        params: {
          ids: params.iocIds,
          comment: params.comment,
        },
      },
    );

    return { data };
  },
  examplePerform: async (_context, params) => ({
    data: { ...deleteIocExamplePayload.data, resources: params.iocIds },
  }),
  examplePayload: deleteIocExamplePayload,
});
