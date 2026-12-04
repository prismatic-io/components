import { input, util } from "@prismatic-io/spectral";
import { toOptionalObject, toOptionalString } from "../util";
import {
  connection,
  content,
  flags,
  mailbox,
  messageIndex,
  path,
  range,
} from "./common";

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
  mailbox,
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

export const createMailboxInputs = {
  connection,
  path: {
    ...path,
    comments: "The full path of the mailbox to create.",
  },
};

export const deleteMessageInputs = {
  connection,
  mailbox,
  messageIndex,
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

export const getStatusInputs = {
  connection,
  mailbox,
};

export const listMailboxesInputs = {
  connection,
};

export const removeFlagsInputs = {
  connection,
  mailbox,
  range,
  flags,
};

export const renameMailboxInputs = {
  connection,
  path: {
    ...path,
    comments: "The current path of the mailbox to rename.",
  },
  newPath: {
    ...path,
    label: "New Path",
    comments: "The new path for the mailbox.",
  },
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
