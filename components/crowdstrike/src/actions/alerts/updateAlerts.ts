import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { requireAnyUpdate, requireNonEmptyList } from "../../utils";
import { updateAlertsExamplePayload } from "../../examplePayloads/alerts";
import { updateAlertsInputs } from "../../inputs";
import { updateAlertsOutputSchema } from "../../outputSchemas";
import type { FalconActionParameter, FalconResponse } from "../../types";
import { ALERTS_ENTITIES_ALERTS_V3 } from "../../constants";

export const updateAlerts = action({
  display: {
    label: "Update Alerts",
    description:
      "Change the status, assignee, visibility, or comments on alerts",
  },
  inputs: updateAlertsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateAlertsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(params.alertIds, updateAlertsInputs.alertIds.label);
    const actionParameters: FalconActionParameter[] = [];

    if (params.status) {
      actionParameters.push({ name: "update_status", value: params.status });
    }
    if (params.unassign) {
      actionParameters.push({ name: "unassign", value: "" });
    } else if (params.assignToUuid) {
      actionParameters.push({
        name: "assign_to_uuid",
        value: params.assignToUuid,
      });
    }
    if (params.comment) {
      actionParameters.push({ name: "append_comment", value: params.comment });
    }
    if (params.showInUi) {
      actionParameters.push({ name: "show_in_ui", value: params.showInUi });
    }

    requireAnyUpdate(actionParameters.length > 0, [
      updateAlertsInputs.status.label,
      updateAlertsInputs.assignToUuid.label,
      updateAlertsInputs.unassign.label,
      updateAlertsInputs.comment.label,
      updateAlertsInputs.showInUi.label,
    ]);

    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.patch<FalconResponse>(
      ALERTS_ENTITIES_ALERTS_V3,
      {
        composite_ids: params.alertIds,
        action_parameters: actionParameters,
      },
    );

    return { data };
  },
  examplePerform: async () => updateAlertsExamplePayload,
  examplePayload: updateAlertsExamplePayload,
});
