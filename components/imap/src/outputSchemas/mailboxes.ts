const mailboxStatusSchema = {
  type: "object" as const,
  properties: {
    path: { type: "string" },
    messages: { type: "number" },
    recent: { type: "number" },
    uidNext: { type: "number" },
    uidValidity: { type: "string" },
    unseen: { type: "number" },
    highestModseq: { type: "string" },
    size: { type: "number" },
    deleted: { type: "number" },
  },
  required: ["path"],
};

const mailboxListEntrySchema = {
  type: "object" as const,
  properties: {
    path: { type: "string" },
    pathAsListed: { type: "string" },
    name: { type: "string" },
    delimiter: { type: "string" },
    parent: { type: "array", items: { type: "string" } },
    parentPath: { type: "string" },
    flags: { type: "array", items: { type: "string" } },
    specialUse: { type: "string" },
    specialUseSource: { type: "string", enum: ["user", "extension", "name"] },
    listed: { type: "boolean" },
    subscribed: { type: "boolean" },
    status: mailboxStatusSchema,
  },
  required: [
    "path",
    "pathAsListed",
    "name",
    "delimiter",
    "parent",
    "parentPath",
    "flags",
    "listed",
    "subscribed",
  ],
};

export const listMailboxesOutputSchema = {
  type: "array" as const,
  items: mailboxListEntrySchema,
};

export const getStatusOutputSchema = mailboxStatusSchema;

export const createMailboxOutputSchema = {
  type: "object" as const,
  properties: {
    path: { type: "string" },
    mailboxId: { type: "string" },
    created: { type: "boolean" },
  },
  required: ["path", "created"],
};

export const renameMailboxOutputSchema = {
  type: "object" as const,
  properties: {
    path: { type: "string" },
    newPath: { type: "string" },
  },
  required: ["path", "newPath"],
};
