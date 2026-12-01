import type { AssetResponse } from "./shared";

export interface PollingState extends Record<string, unknown> {
  lastPolledAt?: string;
}

export interface FrontifyChangesObject {
  created: AssetResponse[];
  updated: AssetResponse[];
}

export interface FrontifyRecordChange {
  changeType: "created" | "updated";
  record: AssetResponse;
}
