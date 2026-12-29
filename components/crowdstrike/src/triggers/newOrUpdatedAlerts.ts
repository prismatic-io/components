import { pollingTrigger } from "@prismatic-io/spectral";
import { createClient } from "../client";
import {
  ALERTS_ENTITIES_ALERTS_V2,
  ALERTS_QUERIES_ALERTS_V2,
  FALCON_ENTITIES_BODY_KEY,
  POLLING_BATCH_SIZE,
} from "../constants";
import { newOrUpdatedAlertsExamplePayload } from "../examplePayloads";
import { newOrUpdatedAlertsInputs } from "../inputs";
import type {
  FalconChangesObject,
  FalconPollingState,
  FalconRecordChange,
} from "../types";
import {
  pollFalconChanges,
  resolveFalconRecordChanges,
  resolvePageLimit,
} from "../utils";

export const newOrUpdatedAlerts = pollingTrigger({
  display: {
    label: "New or Updated Alerts",
    description:
      "Retrieves existing and ongoing alerts from CrowdStrike Falcon. Load history once, check for changes on a schedule, or both.",
  },
  inputs: newOrUpdatedAlertsInputs,
  triggerResolverSupport: "valid",
  batchConfig: { batchSize: POLLING_BATCH_SIZE },
  triggerResolver: {
    resolveItems: (_context, { payload }): FalconRecordChange[] =>
      resolveFalconRecordChanges(payload.body.data as FalconChangesObject),
  },
  perform: async (context, payload, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    const outcome = await pollFalconChanges(
      client,
      {
        queryPath: ALERTS_QUERIES_ALERTS_V2,
        entitiesPath: ALERTS_ENTITIES_ALERTS_V2,
        timestampField: "updated_timestamp",
        createdField: "created_timestamp",
        idField: "composite_id",
        bodyKey: FALCON_ENTITIES_BODY_KEY.COMPOSITE_IDS,
      },
      {
        state: context.polling.getState() as FalconPollingState | undefined,
        lookBackDate: params.lookBackDate,
        userFilter: params.filter,
        queryParams: { include_hidden: params.includeHidden },
        limit: resolvePageLimit(
          params.recordsPerPoll,
          Boolean(context.batch?.enabled),
        ),
        showNewRecords: params.showNewRecords,
        showUpdatedRecords: params.showUpdatedRecords,
      },
    );

    if (outcome.persist) {
      context.polling.setState({ ...outcome.state });
    }

    return {
      payload: { ...payload, body: { data: outcome.data } },
      polledNoChanges: outcome.polledNoChanges,
    };
  },
  examplePayload: newOrUpdatedAlertsExamplePayload,
});
