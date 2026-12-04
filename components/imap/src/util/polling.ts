import type { FetchMessageObject } from "imapflow";
import type { ImapChangesObject, ImapRecordChange } from "../types";

export const nextUidNext = (
  uidNext: number,
  messages: FetchMessageObject[],
): number =>
  messages.reduce((next, message) => Math.max(next, message.uid + 1), uidNext);

export const resolveImapRecordChanges = (
  data: ImapChangesObject | undefined,
): ImapRecordChange[] => {
  if (!data || !Array.isArray(data)) return [];
  return data.map((record) => ({ changeType: "created" as const, record }));
};
