export const createMailboxExamplePayload = {
  data: {
    path: "New-Mailbox",
    created: true,
  },
};

export const getStatusExamplePayload = {
  data: {
    path: "INBOX",
    highestModseq: "10914782",
    messages: 61,
    recent: 0,
    uidNext: 76791,
    uidValidity: "596391842",
    unseen: 41,
  },
};

export const listMailboxesExamplePayload = {
  data: [
    {
      path: "Drafts",
      pathAsListed: "Drafts",
      parent: [] as string[],
      parentPath: "",
      flags: ["\\HasNoChildren"],
      delimiter: "/",
      listed: true,
      name: "Drafts",
      subscribed: true,
    },
    {
      path: "INBOX",
      pathAsListed: "INBOX",
      parent: [] as string[],
      parentPath: "",
      flags: ["\\HasNoChildren"],
      delimiter: "/",
      listed: true,
      specialUse: "\\Inbox",
      name: "INBOX",
      subscribed: true,
    },
    {
      path: "Sent",
      pathAsListed: "Sent",
      parent: [] as string[],
      parentPath: "",
      flags: ["\\HasNoChildren"],
      delimiter: "/",
      listed: true,
      name: "Sent",
      subscribed: true,
    },
  ],
};

export const renameMailboxExamplePayload = {
  data: {
    path: "Old-Mailbox",
    newPath: "New-Mailbox",
  },
};
