import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getAlertsExamplePayload } from "../../examplePayloads/alerts";
import { hydrateByIds, requireNonEmptyList } from "../../utils";
import { getAlertsInputs } from "../../inputs";
import { getAlertsOutputSchema } from "../../outputSchemas";
import {
  ALERTS_ENTITIES_ALERTS_V2,
  FALCON_ENTITIES_BODY_KEY,
} from "../../constants";

export const getAlerts = action({
  display: {
    label: "Get Alerts",
    description: "Retrieve the full records for specific alerts",
  },
  inputs: getAlertsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getAlertsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(params.alertIds, getAlertsInputs.alertIds.label);
    const client = await createClient(params.connection, context.debug.enabled);
    const resources = await hydrateByIds(
      client,
      ALERTS_ENTITIES_ALERTS_V2,
      params.alertIds,
      FALCON_ENTITIES_BODY_KEY.COMPOSITE_IDS,
    );

    return { data: { resources } };
  },
  examplePerform: async (_context, params) => ({
    data: {
      resources: params.alertIds.map((compositeId: string) => ({
        ...(getAlertsExamplePayload.data.resources[0] as Record<
          string,
          unknown
        > as Record<string, unknown>),
        composite_id: compositeId,
      })),
    },
  }),
  examplePayload: getAlertsExamplePayload,
});
