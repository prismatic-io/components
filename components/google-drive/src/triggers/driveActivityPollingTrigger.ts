import { pollingTrigger, type TriggerPayload } from "@prismatic-io/spectral";
import type { driveactivity_v2 } from "@googleapis/driveactivity";
import { createActivityClient } from "../client";
import { DEFAULT_BATCH_SIZE } from "../constants";
import { driveActivityPollingTriggerExamplePayload } from "../examplePayloads";
import { driveActivityPollingTriggerInputs } from "../inputs";
import type { ActivityPaginationState, ActivityQuery, SearchRecordsPollingState } from "../types";
import {
  buildActivityFilter,
  getActivitySyncHandoffKey,
  getInitialSyncCompletedKey,
  isInitialSyncCompleted,
  readActivityRound,
  readEveryAncestor,
  resolveActivitySyncHandoff,
  resolveDriveActivities,
} from "../util";

export interface ActivityResult {
  payload: Omit<TriggerPayload, "body" | "paginationState"> & {
    body: { data: driveactivity_v2.Schema$DriveActivity[]; contentType?: string };
    paginationState?: ActivityPaginationState;
  };
  instanceState?: Record<string, unknown>;
  polledNoChanges: boolean;
}

export const driveActivityPollingTrigger = pollingTrigger({
  display: {
    label: "Drive Activity",
    description:
      "Retrieves existing and ongoing Google Drive activity. Load history once, check for activity on a schedule, or both. By default yields activity on personal 'My Drive'. For activity on a shared drive, specify a shared drive's folder's 'Folder ID'.",
  },
  inputs: driveActivityPollingTriggerInputs,
  triggerResolverSupport: "valid",
  batchConfig: { batchSize: DEFAULT_BATCH_SIZE, concurrentBatchLimit: 1 },
  triggerResolver: {
    resolveItems: (_context, { payload }): driveactivity_v2.Schema$DriveActivity[] =>
      resolveDriveActivities(
        payload.body.data as driveactivity_v2.Schema$DriveActivity[] | undefined,
      ),
    getNextPaginationState: (_context, { payload }): ActivityPaginationState | null =>
      (payload.paginationState as ActivityPaginationState | undefined) ?? null,
  },
  onDeployPerform: async (
    context,
    payload,
    { triggerEvents, connection, ancestorName: ancestors, lookBackDate, ...params },
  ): Promise<ActivityResult> => {
    const incoming = payload.paginationState as ActivityPaginationState | undefined;

    const nothingToDo = (): ActivityResult => ({
      payload: { ...payload, paginationState: undefined, body: { data: [] } },
      polledNoChanges: true,
    });

    if (!incoming && isInitialSyncCompleted(context)) {
      return nothingToDo();
    }

    if (!lookBackDate) {
      return nothingToDo();
    }

    const windowStart = incoming?.windowStart || lookBackDate;
    const cycleEnd = incoming?.cycleEnd ?? new Date().toISOString();

    const { activities, nextState } = await readActivityRound(
      {
        drive: createActivityClient(connection),
        params,
        ancestors,
        filter: buildActivityFilter(windowStart, triggerEvents),
      },
      { windowStart, cycleEnd },
      incoming,
    );

    const result: ActivityResult = {
      payload: { ...payload, paginationState: nextState, body: { data: activities } },
      polledNoChanges: activities.length === 0 && !nextState && !incoming,
    };
    if (!nextState) {
      result.instanceState = {
        ...context.instanceState,
        [getActivitySyncHandoffKey(context)]: cycleEnd,
        [getInitialSyncCompletedKey(context)]: true,
      };
    }

    return result;
  },
  onDeployResolver: {
    resolveItems: (_context, { payload }): driveactivity_v2.Schema$DriveActivity[] =>
      resolveDriveActivities(
        payload.body.data as driveactivity_v2.Schema$DriveActivity[] | undefined,
      ),
    getNextPaginationState: (_context, { payload }): ActivityPaginationState | null =>
      (payload.paginationState as ActivityPaginationState | undefined) ?? null,
  },
  perform: async (
    context,
    payload,
    { triggerEvents, connection, ancestorName: ancestors, lookBackDate, ...params },
  ): Promise<ActivityResult> => {
    const pollState = context.polling.getState() as SearchRecordsPollingState;
    const carried = payload.paginationState as ActivityPaginationState | undefined;
    const isBatching = context.batch?.enabled === true;
    const isPlatformDrivenRound = isBatching && Boolean(carried);
    const saved = isBatching && !carried ? pollState.drain : undefined;
    const incoming = carried ?? saved;
    const handoff = resolveActivitySyncHandoff(context);

    const windowStart =
      incoming?.windowStart ||
      pollState.lastPolledAt ||
      handoff ||
      lookBackDate ||
      new Date().toISOString();
    const cycleEnd = incoming?.cycleEnd ?? new Date().toISOString();
    const query: ActivityQuery = {
      drive: createActivityClient(connection),
      params,
      ancestors,
      filter: buildActivityFilter(windowStart, triggerEvents),
    };

    const { activities, nextState } = isBatching
      ? await readActivityRound(query, { windowStart, cycleEnd }, carried, saved)
      : await readEveryAncestor(query);

    context.polling.setState(
      nextState
        ? { lastPolledAt: pollState.lastPolledAt, drain: nextState }
        : { lastPolledAt: cycleEnd },
    );

    const result: ActivityResult = {
      payload: { ...payload, paginationState: nextState, body: { data: activities } },
      polledNoChanges: activities.length === 0 && !nextState && !isPlatformDrivenRound,
    };
    if (handoff && !nextState) {
      result.instanceState = {
        ...context.instanceState,
        [getActivitySyncHandoffKey(context)]: null,
      };
    }

    return result;
  },
  examplePayload: driveActivityPollingTriggerExamplePayload,
});
