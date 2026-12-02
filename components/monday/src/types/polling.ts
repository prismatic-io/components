import type { MondayItem } from "./items";

export interface PollingState extends Record<string, unknown> {
  lastPolledAt?: string;
}

export interface PollingRecordChange {
  changeType: "created" | "updated";
  record: MondayItem;
}

export interface PollingChangesObject {
  created?: MondayItem[];
  updated?: MondayItem[];
}
