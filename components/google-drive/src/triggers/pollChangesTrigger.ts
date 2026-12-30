import { type Connection, pollingTrigger, type TriggerPayload, util } from "@prismatic-io/spectral";
import type { drive_v3 } from "@googleapis/drive";
import { listChanges } from "../actions/changes/listChanges";
import { createClient } from "../client";
import { CHANGE_LIST_KIND, DEFAULT_BATCH_SIZE } from "../constants";
import { pollChangesTriggerExamplePayload } from "../examplePayloads";
import { pollChangesTriggerInputs } from "../inputs";
import type {
  BackfillCursor,
  ChangesPaginationState,
  ChangesPollingState,
  ListChange,
  ListChangesResponse,
  PollRound,
} from "../types";
import {
  fetchStartPageToken,
  getInitialSyncCompletedKey,
  getListChangesLegacyStateKey,
  getListChangesNewStateKey,
  isInitialSyncCompleted,
  readBackfillRound,
  readFirstRound,
  readResumedRound,
  resolveListChangeItems,
  resolveListChangesPageToken,
} from "../util";

export interface PollResult {
  payload: Omit<TriggerPayload, "body" | "paginationState"> & {
    body: { data: PollRound["data"]; contentType?: string };
    paginationState?: ChangesPaginationState;
  };
  crossFlowState?: Record<string, string>;
  instanceState?: Record<string, unknown>;
  polledNoChanges: boolean;
}

interface OnDeployParams {
  connection?: Connection;
  driveId?: unknown;
  lookBackDate?: string;
}

export const pollChangesTrigger = pollingTrigger({
  display: {
    label: "New and Updated Files",
    description:
      "Retrieves existing and ongoing files for a specified Google Drive, or all drives if omitted. Load history once, check for changes on a schedule, or both.",
  },
  pollAction: listChanges,
  inputs: pollChangesTriggerInputs,
  triggerResolverSupport: "valid",
  batchConfig: { batchSize: DEFAULT_BATCH_SIZE, concurrentBatchLimit: 1 },
  triggerResolver: {
    resolveItems: (_context, { payload }): ListChange[] =>
      resolveListChangeItems(payload.body.data as ListChangesResponse | undefined),
    getNextPaginationState: (_context, { payload }): ChangesPaginationState | null =>
      (payload.paginationState as ChangesPaginationState | undefined) ?? null,
  },
  onDeployPerform: async (context, payload, params): Promise<PollResult> => {
    const { connection, driveId, lookBackDate } = params as OnDeployParams;
    const stateKey = getListChangesNewStateKey(context);
    const incoming = payload.paginationState as ChangesPaginationState | undefined;
    const scopedDriveId = util.types.toString(driveId);

    const nothingToDo = (): PollResult => ({
      payload: {
        ...payload,
        paginationState: undefined,
        body: { data: { kind: CHANGE_LIST_KIND, changes: [] } },
      },
      polledNoChanges: true,
    });

    if (!incoming && isInitialSyncCompleted(context)) {
      return nothingToDo();
    }

    if (!lookBackDate || !connection) {
      return nothingToDo();
    }

    const client = createClient(connection);
    const backfill: BackfillCursor = incoming?.backfill ?? {
      modifiedAfter: lookBackDate,
      startPageToken: await fetchStartPageToken(client, scopedDriveId),
    };
    const round = await readBackfillRound(
      { client, driveId: scopedDriveId },
      backfill,
      incoming?.pageToken,
    );

    const result: PollResult = {
      payload: { ...payload, paginationState: round.nextState, body: { data: round.data } },
      polledNoChanges: round.noChanges && !incoming,
    };
    if (!round.nextState) {
      result.crossFlowState = { [stateKey]: backfill.startPageToken };
      result.instanceState = {
        ...context.instanceState,
        [getInitialSyncCompletedKey(context)]: true,
      };
    }

    return result;
  },
  onDeployResolver: {
    resolveItems: (_context, { payload }): ListChange[] =>
      resolveListChangeItems(payload.body.data as ListChangesResponse | undefined),
    getNextPaginationState: (_context, { payload }): ChangesPaginationState | null =>
      (payload.paginationState as ChangesPaginationState | undefined) ?? null,
  },
  perform: async (context, payload, params): Promise<PollResult> => {
    const source = { client: createClient(params.connection), driveId: params.driveId };
    const incoming = payload.paginationState as ChangesPaginationState | undefined;
    const state = context.polling.getState() as ChangesPollingState;
    const isBatching = context.batch?.enabled === true;
    const { value: storedToken, isLegacy } = resolveListChangesPageToken(context);

    const round = await (readResumedRound(source, isBatching, incoming, state, storedToken) ??
      readFirstRound(source, params.lookBackDate, context.logger));

    if (round.pollingState) {
      context.polling.setState(round.pollingState);
    }

    const result: PollResult = {
      payload: {
        ...payload,
        paginationState: round.nextState,
        body: { data: round.data },
      },
      polledNoChanges: round.noChanges && !incoming,
    };
    if (round.cursor) {
      result.crossFlowState = { [getListChangesNewStateKey(context)]: round.cursor };
    }
    if (isLegacy) {
      result.instanceState = {
        ...context.instanceState,
        [getListChangesLegacyStateKey(context)]: null,
      };
    }

    return result;
  },
  examplePayload: pollChangesTriggerExamplePayload,
});
