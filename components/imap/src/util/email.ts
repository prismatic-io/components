import type { FetchMessageObject } from "imapflow";
import { simpleParser } from "mailparser";
import type { ImapEmailRecord } from "../types";

export const toEmailRecords = async (
  messages: FetchMessageObject[],
  fetchContent: boolean,
): Promise<ImapEmailRecord[]> => {
  const emails: ImapEmailRecord[] = [];
  for (const message of messages) {
    emails.push(await toEmailRecord(message, fetchContent));
  }
  return emails;
};

export const toEmailRecord = async (
  message: FetchMessageObject,
  fetchContent: boolean,
): Promise<ImapEmailRecord> => {
  const email: ImapEmailRecord = {
    uid: message.uid,
    envelope: message.envelope,
    flags: [...(message.flags ?? [])],
    internalDate: message.internalDate,
    size: message.size,
  };

  if (fetchContent && message.source) {
    try {
      const parsed = await simpleParser(message.source);
      email.text = parsed.text;
      email.html = parsed.html;
      email.attachments = parsed.attachments.map(
        ({ filename, size, contentType }) => ({
          filename,
          size,
          contentType,
        }),
      );
    } catch (error) {
      email.parseError = error instanceof Error ? error.message : `${error}`;
    }
  }

  return email;
};
