import type { driveactivity_v2 } from "@googleapis/driveactivity";

export interface ActivityPaginationState extends Record<string, unknown> {
  ancestorIndex: number;
  windowStart: string;
  cycleEnd: string;
  pageToken?: string;
}

export interface SearchRecordsPollingState {
  lastPolledAt?: string;
  drain?: ActivityPaginationState;
}

export interface ActivityQuery {
  drive: driveactivity_v2.Driveactivity;
  params: Record<string, unknown>;
  ancestors: (string | undefined)[];
  filter: string;
}

export interface ActivityWindow {
  windowStart: string;
  cycleEnd: string;
}

export interface ActivityRound {
  activities: driveactivity_v2.Schema$DriveActivity[];
  nextState?: ActivityPaginationState;
}

export interface RequestFailure {
  code?: unknown;
  status?: unknown;
}
