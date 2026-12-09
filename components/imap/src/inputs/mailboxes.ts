import { connection, mailbox, path } from "./common";

export const createMailboxInputs = {
  connection,
  path: {
    ...path,
    comments: "The full path of the mailbox to create.",
  },
};

export const getStatusInputs = {
  connection,
  mailbox,
};

export const listMailboxesInputs = {
  connection,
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
    comments:
      "The new full path for the mailbox, including any parent mailboxes, such as Archive/2024.",
  },
};
