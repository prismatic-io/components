import type { gmail_v1 } from "@googleapis/gmail";
import type { Connection } from "@prismatic-io/spectral";

export interface PollChangesTriggerParams {
  connection: Connection;
  userId: string;
  getMessageDetails: boolean;
  lookBackDate: string;
  labelId?: string;
}

export type PollChangesTriggerState = {
  historyId: string | null | undefined;
  lastPolledAt: string | undefined;
};

export interface GmailPollChanges {
  history?: gmail_v1.Schema$History[];
  historyId?: string | null;
}

export type GmailChangeType = "created" | "updated" | "deleted";

export interface GmailRecordChange {
  changeType: GmailChangeType;
  record: unknown;
}
