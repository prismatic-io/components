import { input, util } from "@prismatic-io/spectral";
import { asStringArray } from "../util";

export const connection = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The IMAP connection to use.",
});

export const mailbox = input({
  label: "Mailbox",
  type: "string",
  required: true,
  comments:
    "The mailbox to operate on, such as INBOX or a nested folder path like INBOX/Archive.",
  example: "INBOX",
  placeholder: "Enter mailbox name",
  clean: util.types.toString,
});

export const path = input({
  label: "Path",
  type: "string",
  required: true,
  comments:
    "The full mailbox path, using the server's hierarchy delimiter (for example, INBOX/Archive).",
  example: "INBOX",
  placeholder: "Enter mailbox path",
  clean: util.types.toString,
});

export const range = input({
  label: "Range",
  type: "string",
  required: true,
  comments:
    "The UIDs of the messages to act on, as a comma-separated list or UID ranges (for example, 1,2,4:6). Use * for the latest message.",
  example: "1,2,4:6",
  placeholder: "Enter message range",
  clean: util.types.toString,
});

export const flags = input({
  label: "Flags",
  type: "string",
  required: true,
  collection: "valuelist",
  comments:
    "Each item is one IMAP flag: a system flag such as \\Seen or \\Flagged, or a custom keyword.",
  example: "\\Flagged",
  placeholder: "Enter flag value",
  clean: asStringArray,
});

export const content = input({
  label: "Message Content",
  type: "string",
  required: true,
  comments: "The raw RFC 822 formatted message content to append.",
  example:
    "From: sender@example.com\r\nTo: recipient@example.com\r\nSubject: Weekly report\r\n\r\nThe body of the message is plain text.",
  placeholder: "Enter message content",
  clean: util.types.toString,
});

export const messageIndex = input({
  label: "Message UID",
  type: "string",
  required: true,
  example: "5",
  comments:
    "The unique identifier the server assigns to the message within the mailbox, as returned by Search / List Mailbox Messages.",
  placeholder: "Enter message UID",
  clean: util.types.toString,
});
