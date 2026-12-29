import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { updateIocExamplePayload } from "../../examplePayloads/iocs";
import { updateIocInputs } from "../../inputs";
import { iocOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { compact, requireAnyUpdate, requireNonEmptyList } from "../../utils";
import { IOCS_ENTITIES_INDICATORS_V1 } from "../../constants";
import { getIocExamplePayload } from "../../examplePayloads/iocs";

export const updateIoc = action({
  display: {
    label: "Update Custom Indicators",
    description:
      "Change the action, severity, description, or expiration of custom indicators",
  },
  inputs: updateIocInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: iocOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(params.iocIds, updateIocInputs.iocIds.label);
    requireAnyUpdate(
      params.action !== undefined ||
        params.severity !== undefined ||
        params.description !== undefined ||
        params.expiration !== undefined,
      [
        updateIocInputs.action.label,
        updateIocInputs.severity.label,
        updateIocInputs.description.label,
        updateIocInputs.expiration.label,
      ],
    );
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.patch<FalconResponse>(
      IOCS_ENTITIES_INDICATORS_V1,
      {
        comment: params.requestOptions.comment,
        indicators: params.iocIds.map((id) => ({
          id,
          action: params.action,
          severity: params.severity,
          description: params.description,
          expiration: params.expiration,
        })),
      },
      {
        params: {
          retrodetects: params.requestOptions.retrodetects,
          ignore_warnings: params.requestOptions.ignoreWarnings,
        },
      },
    );

    return { data };
  },
  examplePerform: async (_context, params) => ({
    data: {
      ...updateIocExamplePayload.data,
      resources: params.iocIds.map((id) => ({
        ...(getIocExamplePayload.data.resources?.[0] as Record<
          string,
          unknown
        >),
        id,
        ...compact({
          action: params.action,
          severity: params.severity,
          description: params.description,
          expiration: params.expiration,
        }),
      })),
    },
  }),
  examplePayload: updateIocExamplePayload,
});
