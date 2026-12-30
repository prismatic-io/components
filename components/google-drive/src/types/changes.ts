import type { drive_v3 } from "@googleapis/drive";

interface ListChangeFile {
  kind?: string | null;
  mimeType?: string | null;
  id?: string | null;
  name?: string | null;
}

interface ListChangeItem {
  kind?: string | null;
  removed?: boolean | null;
  file?: ListChangeFile;
  fileId?: string | null;
  time?: string | null;
  changeType?: "file" | "drive" | null;
}

export interface ListChangesResponse {
  kind?: string | null;
  newStartPageToken?: string | null;
  nextPageToken?: string | null;
  changes?: ListChangeItem[];
}

export interface ResolvedListChangesPageToken {
  value: string;
  isLegacy: boolean;
}

export type ListChange = NonNullable<ListChangesResponse["changes"]>[number];

export interface BackfillCursor extends Record<string, unknown> {
  modifiedAfter: string;
  startPageToken: string;
}

export interface ChangesPaginationState extends Record<string, unknown> {
  pageToken: string;
  backfill?: BackfillCursor;
}

export interface ChangesPollingState extends Record<string, unknown> {
  backfill?: BackfillCursor;
  backfillPageToken?: string;
}

export interface ChangesSource {
  client: drive_v3.Drive;
  driveId: string;
}

export interface PollRound {
  data: ListChangesResponse | drive_v3.Schema$ChangeList;
  noChanges: boolean;
  cursor?: string;
  pollingState?: ChangesPollingState;
  nextState?: ChangesPaginationState;
}
