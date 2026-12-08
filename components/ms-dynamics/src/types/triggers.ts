export interface PollingState extends Record<string, unknown> {
  lastPolledAt?: string;
  boundaryEtags?: string[];
}

export interface DynamicsRecord extends Record<string, unknown> {
  "@odata.etag"?: string;
  createdon?: string | Date;
  modifiedon?: string | Date;
}

export interface PollingChangeKinds {
  created: boolean;
  updated: boolean;
}

export interface PlannedPoll {
  created: DynamicsRecord[];
  updated: DynamicsRecord[];
  nextState: { lastPolledAt: string; boundaryEtags: string[] };
}

export interface DynamicsChangesObject {
  created?: DynamicsRecord[];
  updated?: DynamicsRecord[];
}

export interface DynamicsRecordChange {
  changeType: "created" | "updated";
  record: DynamicsRecord;
}
