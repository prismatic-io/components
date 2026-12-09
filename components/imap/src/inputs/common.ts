import { input, util } from "@prismatic-io/spectral";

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
