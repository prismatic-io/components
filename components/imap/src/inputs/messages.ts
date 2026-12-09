import { input, util } from "@prismatic-io/spectral";
import { asStringArray, toOptionalObject, toOptionalString } from "../util";
import { connection, mailbox, path } from "./common";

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

const from = input({
  label: "From",
  type: "string",
  required: false,
  comments: "Filter email messages by sender.",
  example: "someone@example.com",
  placeholder: "Enter sender email address",
  clean: toOptionalString,
});

const to = input({
  label: "To",
  type: "string",
  required: false,
  comments: "Filter email messages by recipient.",
  example: "someone@example.com",
  placeholder: "Enter recipient email address",
  clean: toOptionalString,
});

const readUnread = input({
  label: "Read / Unread Filter",
  type: "string",
  required: true,
  default: "all",
  comments:
    "Limits results to unread messages, read messages, or all messages, based on the Seen flag.",
  placeholder: "Select read status",
  model: [
    { label: "Show all messages", value: "all" },
    { label: "Show only unread messages", value: "unread" },
    { label: "Show only read messages", value: "read" },
  ],
  clean: util.types.toString,
});

const filterOptions = input({
  label: "Filter Options",
  type: "code",
  language: "json",
  required: false,
  comments:
    "A JSON object of additional IMAP search criteria, such as since, before, subject or recent. Keys set here override From and To.",
  placeholder: "Enter filter options as JSON",
  example: JSON.stringify(
    {
      recent: true,
      subject: "example",
      from: "someone@example.com",
      to: "someone@example.com",
      since: "2025-01-01",
      before: "2025-02-01",
    },
    null,
    2,
  ),
  clean: toOptionalObject,
});

export const addFlagsInputs = {
  connection,
  mailbox,
  range,
  flags,
};

export const appendMessageInputs = {
  connection,
  mailbox: {
    ...mailbox,
    comments:
      "Not used by this action: the message is appended to the mailbox in Path.",
  },
  path: {
    ...path,
    comments: "The path of the mailbox to append the message to.",
  },
  content,
};

export const copyMessageInputs = {
  connection,
  mailbox,
  range,
  path: {
    ...path,
    label: "New Path",
    comments: "The path of the destination mailbox the messages are copied to.",
  },
};

export const deleteMessageInputs = {
  connection,
  mailbox,
  messageIndex: {
    ...messageIndex,
    comments:
      "The UID of the message to delete, as returned by Search / List Mailbox Messages. A list or range of UIDs, such as 12,13 or 4:6, deletes each of them; a value with * is refused. On a server without the UIDPLUS extension, the delete also removes every other message in the mailbox already marked \\Deleted.",
  },
};

export const downloadMessageInputs = {
  connection,
  mailbox,
  messageIndex: {
    ...messageIndex,
    comments:
      "The UID of the message to download, as returned by Search / List Mailbox Messages.",
  },
};

export const removeFlagsInputs = {
  connection,
  mailbox,
  range,
  flags,
};

export const searchMailboxInputs = {
  connection,
  mailbox,
  readUnread,
  from,
  to,
  filterOptions,
};

export const setFlagsInputs = {
  connection,
  mailbox,
  range,
  flags,
};
