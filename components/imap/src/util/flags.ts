import { util } from "@prismatic-io/spectral";
import type { ImapFlow } from "imapflow";
import { canUseFlag, formatFlag } from "imapflow/lib/tools";

export const toFlagList = (flags: unknown): string[] => {
  const values = Array.isArray(flags) ? flags : flags == null ? [] : [flags];
  const list = values
    .map((flag) => util.types.toString(flag).trim())
    .filter((flag) => flag);
  if (!list.length) {
    throw new Error("Flags must contain at least one flag, such as \\Seen.");
  }
  return list;
};

export const assertFlagsValid = (flags: string[]): void => {
  const invalid = flags.filter((flag) => !formatFlag(flag));
  if (invalid.length) {
    throw new Error(
      `These flags are not valid IMAP flags or cannot be changed, so the server would not receive them: ${invalid.join(", ")}.`,
    );
  }
};

export const assertFlagsAccepted = (
  client: ImapFlow,
  mailbox: string,
  flags: string[],
): void => {
  assertFlagsValid(flags);
  const rejected = flags.filter((flag) => {
    const formatted = formatFlag(flag);
    return formatted && !canUseFlag(client.mailbox, formatted);
  });
  if (rejected.length) {
    throw new Error(
      `Mailbox "${mailbox}" does not accept these flags, so the server would not store them: ${rejected.join(", ")}.`,
    );
  }
};
