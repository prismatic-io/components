import type { TriggerBaseResult, TriggerPayload } from "@prismatic-io/spectral";
import type { FalconEntitiesBodyKey } from "../constants";

export type FalconPolledRecord = Record<string, unknown>;

export type FalconPollingResult = TriggerBaseResult<TriggerPayload>;

export interface FalconPollingState {
  watermark?: string;
  boundaryIds?: string[];
  backfillActive?: boolean;
}

export interface FalconPollingTriggerConfig {
  queryPath: string;
  entitiesPath: string;
  timestampField: string;
  createdField: string;
  idField: string;
  bodyKey: FalconEntitiesBodyKey;
}

export interface FalconPollRequest {
  lookBackDate: string;
  limit: number;
  showNewRecords: boolean;
  showUpdatedRecords: boolean;
  state?: FalconPollingState;
  userFilter?: string;
  queryParams?: Record<string, unknown>;
}

export interface FalconChangesObject {
  createdRecords?: FalconPolledRecord[];
  updatedRecords?: FalconPolledRecord[];
}

export interface FalconPollOutcome {
  data: FalconChangesObject;
  state: FalconPollingState;
  persist: boolean;
  polledNoChanges: boolean;
}

export interface FalconRecordChange {
  changeType: "created" | "updated";
  record: FalconPolledRecord;
}

export interface FalconDrainOptions
  extends Pick<
      FalconPollingTriggerConfig,
      "queryPath" | "entitiesPath" | "bodyKey" | "timestampField" | "idField"
    >,
    Pick<FalconPollRequest, "limit" | "userFilter" | "queryParams"> {
  boundaryIds: Set<string>;
  watermark: string;
  horizon: string;
}

export interface FalconDrainResult {
  records: FalconPolledRecord[];
  hasMore: boolean;
}

export interface FalconWatermarkAdvance {
  watermark: string;
  boundaryIds: string[];
}

export interface FalconAdvanceOptions {
  timestampField: string;
  idField: string;
  watermark: string;
  boundaryIds: Set<string>;
}

export interface FalconSplitChangesOptions {
  createdField: string;
  watermark: string;
  idField: string;
  boundaryIds: Set<string>;
  showNewRecords: boolean;
  showUpdatedRecords: boolean;
}
