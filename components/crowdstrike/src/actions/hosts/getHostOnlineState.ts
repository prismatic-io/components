import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { requireNonEmptyList } from "../../utils";
import { getHostOnlineStateExamplePayload } from "../../examplePayloads/hosts";
import { getHostOnlineStateInputs } from "../../inputs";
import { getHostOnlineStateOutputSchema } from "../../outputSchemas";
import type { FalconResponse } from "../../types";
import { DEVICES_ENTITIES_ONLINE_STATE_V1 } from "../../constants";

export const getHostOnlineState = action({
  display: {
    label: "Get Host Online State",
    description:
      "Check whether hosts are currently online, offline, or unknown",
  },
  inputs: getHostOnlineStateInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getHostOnlineStateOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    requireNonEmptyList(params.hostIds, getHostOnlineStateInputs.hostIds.label);
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get<FalconResponse>(
      DEVICES_ENTITIES_ONLINE_STATE_V1,
      { params: { ids: params.hostIds } },
    );

    return { data };
  },
  examplePayload: getHostOnlineStateExamplePayload,
});
