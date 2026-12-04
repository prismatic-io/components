import { util } from "@prismatic-io/spectral";
import type { FetchMessageObject, ImapFlow } from "imapflow";
import type { ImapMailboxCursor } from "../types";

export const readMailboxCursor = async (
  client: ImapFlow,
  mailbox: string,
): Promise<ImapMailboxCursor> => {
  const status = await client.status(mailbox, {
    uidNext: true,
    uidValidity: true,
    messages: true,
    recent: true,
    unseen: true,
    highestModseq: true,
  });
  if (
    !status ||
    status.uidNext === undefined ||
    status.uidValidity === undefined
  ) {
    throw new Error(
      `Could not read UIDNEXT/UIDVALIDITY for mailbox "${mailbox}".`,
    );
  }
  return {
    uidNext: status.uidNext,
    uidValidity: util.types.toString(status.uidValidity),
  };
};

export const findLookBackStartUid = async (
  client: ImapFlow,
  lookBackDate: string,
): Promise<number | undefined> => {
  const since = new Date(lookBackDate);
  const uids = await client.search({ since }, { uid: true });
  if (!uids) {
    throw new Error(
      `Could not search the mailbox for emails since ${lookBackDate}.`,
    );
  }
  if (uids.length === 0) return undefined;
  return uids.reduce((a, b) => Math.min(a, b));
};

export const fetchMessagesFromUid = async (
  client: ImapFlow,
  startUid: number,
  fetchContent: boolean,
): Promise<FetchMessageObject[]> => {
  const messages: FetchMessageObject[] = [];
  for await (const message of client.fetch(
    `${startUid}:*`,
    {
      uid: true,
      envelope: true,
      flags: true,
      internalDate: true,
      size: true,
      source: fetchContent,
    },
    { uid: true },
  )) {
    if (message.uid >= startUid) messages.push(message);
  }
  return messages;
};

export const markMessagesAsRead = async (
  client: ImapFlow,
  messages: FetchMessageObject[],
): Promise<void> => {
  const deliveredUids = toUidSet(messages.map((message) => message.uid));
  if (!deliveredUids) return;
  const flagged = await client.messageFlagsAdd(deliveredUids, ["\\Seen"], {
    uid: true,
  });
  if (!flagged) {
    throw new Error(
      "Could not mark the delivered emails as read. The mailbox may be read-only or may not accept the \\Seen flag; turn off Mark as Read to keep receiving emails.",
    );
  }
};

export const normalizeMailboxPath = (path: string): string =>
  path.toUpperCase() === "INBOX" ? "INBOX" : path;

export const toUidSet = (uids: number[]): string => {
  const sorted = [...new Set(uids)].sort((a, b) => a - b);
  const ranges: string[] = [];
  let start = sorted[0];
  let end = start;
  for (const uid of sorted.slice(1)) {
    if (uid === end + 1) {
      end = uid;
      continue;
    }
    ranges.push(start === end ? `${start}` : `${start}:${end}`);
    start = uid;
    end = uid;
  }
  if (start !== undefined) {
    ranges.push(start === end ? `${start}` : `${start}:${end}`);
  }
  return ranges.join(",");
};
