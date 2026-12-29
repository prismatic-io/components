import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createIocExamplePayload } from "../../examplePayloads/iocs";
import { createIocInputs } from "../../inputs";
import { iocOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { compact, requireNonEmptyList } from "../../utils";
import {
  IOCS_ENTITIES_INDICATORS_V1,
  SEVERITY_REQUIRED_ACTIONS,
} from "../../constants";
import { getIocExamplePayload } from "../../examplePayloads/iocs";

export const createIoc = action({
  display: {
    label: "Create Custom Indicator",
    description:
      "Add a custom indicator of compromise that the sensor will detect or block",
  },
  inputs: createIocInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: iocOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(params.platforms, createIocInputs.platforms.label);
    if (SEVERITY_REQUIRED_ACTIONS.includes(params.action) && !params.severity) {
      throw new Error(
        `A severity is required when the action is "${params.action}". Choose a severity or use the "No Action" or "Allow" action instead.`,
      );
    }
    if (!params.applyGlobally && params.hostGroups.length === 0) {
      throw new Error(
        "At least one host group is required when Apply Globally is false. Either select host groups or enable Apply Globally.",
      );
    }

    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.post<FalconResponse>(
      IOCS_ENTITIES_INDICATORS_V1,
      {
        comment: params.requestOptions.comment,
        indicators: [
          {
            type: params.type,
            value: params.value,
            action: params.action,
            severity: params.severity,
            platforms: params.platforms,
            description: params.description,
            filename: params.filename,
            applied_globally: params.applyGlobally,
            host_groups: params.applyGlobally ? undefined : params.hostGroups,
            expiration: params.expiration,
          },
        ],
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
      ...createIocExamplePayload.data,
      resources: [
        {
          ...(getIocExamplePayload.data.resources?.[0] as Record<
            string,
            unknown
          >),
          ...compact({
            type: params.type,
            value: params.value,
            action: params.action,
            severity: params.severity,
            platforms: params.platforms,
            description: params.description,
            filename: params.filename,
            applied_globally: params.applyGlobally,
            host_groups: params.applyGlobally ? [] : params.hostGroups,
            expiration: params.expiration,
          }),
        },
      ],
    },
  }),
  examplePayload: createIocExamplePayload,
});
