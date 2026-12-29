import type { HttpClient } from "@prismatic-io/spectral/dist/clients/http";
import {
  DEFAULT_RECORDS_PER_POLL,
  MAX_BATCHED_PAGE_SIZE,
  WATERMARK_SKEW_MARGIN_MS,
} from "../constants";
import type {
  FalconChangesObject,
  FalconPollingTriggerConfig,
  FalconPollOutcome,
  FalconPollRequest,
  FalconRecordChange,
} from "../types";
import { countEmitted, splitFalconChanges, truncateToSeconds } from "./changes";
import { drainFreshRecords } from "./drain";
import { advanceWatermark } from "./watermark";

export const resolvePageLimit = (
  requested: number | undefined,
  batchEnabled: boolean,
): number => {
  const limit = requested ?? DEFAULT_RECORDS_PER_POLL;
  return batchEnabled ? Math.min(limit, MAX_BATCHED_PAGE_SIZE) : limit;
};

export const pollFalconChanges = async (
  client: HttpClient,
  config: FalconPollingTriggerConfig,
  request: FalconPollRequest,
): Promise<FalconPollOutcome> => {
  const { state } = request;
  const horizon = new Date(
    truncateToSeconds(
      new Date(Date.now() - WATERMARK_SKEW_MARGIN_MS).toISOString(),
    ),
  ).toISOString();
  const watermark = state?.watermark || request.lookBackDate || horizon;
  const boundaryIds = new Set(state?.boundaryIds ?? []);
  const isBackfill =
    state?.backfillActive ?? (!state?.watermark && request.lookBackDate !== "");

  const drained = await drainFreshRecords(client, {
    queryPath: config.queryPath,
    entitiesPath: config.entitiesPath,
    bodyKey: config.bodyKey,
    timestampField: config.timestampField,
    idField: config.idField,
    userFilter: request.userFilter,
    queryParams: request.queryParams,
    limit: request.limit,
    boundaryIds,
    watermark,
    horizon,
  });

  const data = splitFalconChanges(drained.records, {
    createdField: config.createdField,
    watermark,
    idField: config.idField,
    boundaryIds,
    showNewRecords: isBackfill || request.showNewRecords,
    showUpdatedRecords: isBackfill || request.showUpdatedRecords,
  });

  const next = advanceWatermark(drained.records, {
    timestampField: config.timestampField,
    idField: config.idField,
    watermark,
    boundaryIds,
  });
  const backfillActive = isBackfill && drained.hasMore;

  return {
    data,
    state: { ...next, backfillActive },
    persist:
      drained.records.length > 0 ||
      !state?.watermark ||
      backfillActive !== Boolean(state.backfillActive),
    polledNoChanges: countEmitted(data) === 0,
  };
};

export const resolveFalconRecordChanges = (
  data: FalconChangesObject | undefined,
): FalconRecordChange[] => {
  const changesObject = data ?? {};
  return [
    ...(changesObject.createdRecords ?? []).map(
      (record): FalconRecordChange => ({ changeType: "created", record }),
    ),
    ...(changesObject.updatedRecords ?? []).map(
      (record): FalconRecordChange => ({ changeType: "updated", record }),
    ),
  ];
};
