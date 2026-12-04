import type { MessageEnvelopeObject } from "imapflow";

export interface ImapPollingState {
  lastUidNext?: number;
  uidValidity?: string;
  lastPolledAt?: string;
}

export interface ImapMailboxCursor {
  uidNext: number;
  uidValidity: string;
}

interface ImapEmailAttachment {
  size: number;
  contentType: string;
  filename?: string;
}

export interface ImapEmailRecord {
  uid: number;
  flags: string[];
  envelope?: MessageEnvelopeObject;
  internalDate?: Date | string;
  size?: number;
  text?: string;
  html?: string | false;
  attachments?: ImapEmailAttachment[];
  parseError?: string;
}

export type ImapChangesObject = ImapEmailRecord[];

export interface ImapRecordChange {
  changeType: "created";
  record: ImapEmailRecord;
}
