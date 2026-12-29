import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { requireNonEmptyList } from "../../utils";
import { updateHostTagsExamplePayload } from "../../examplePayloads/hosts";
import { updateHostTagsInputs } from "../../inputs";
import { updateHostTagsOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { DEVICES_ENTITIES_DEVICES_TAGS_V1 } from "../../constants";

export const updateHostTags = action({
  display: {
    label: "Update Host Tags",
    description: "Add or remove Falcon grouping tags on hosts",
  },
  inputs: updateHostTagsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateHostTagsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(params.hostIds, updateHostTagsInputs.hostIds.label);
    const tags = requireNonEmptyList(
      params.tags,
      updateHostTagsInputs.tags.label,
    );
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.patch<FalconResponse>(
      DEVICES_ENTITIES_DEVICES_TAGS_V1,
      {
        action: params.action,
        device_ids: params.hostIds,
        tags,
      },
    );

    return { data };
  },
  examplePerform: async (_context, params) => ({
    data: {
      ...updateHostTagsExamplePayload.data,
      resources: params.hostIds.map((deviceId) => ({
        device_id: deviceId,
        updated: true,
      })),
    },
  }),
  examplePayload: updateHostTagsExamplePayload,
});
