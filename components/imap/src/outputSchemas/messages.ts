export const addFlagsOutputSchema = { type: "boolean" as const };

export const removeFlagsOutputSchema = { type: "boolean" as const };

export const setFlagsOutputSchema = { type: "boolean" as const };

export const deleteMessageOutputSchema = { type: "boolean" as const };

export const appendMessageOutputSchema = {
  type: ["object", "boolean"],
  properties: {
    destination: { type: "string" },
    uidValidity: { type: "string" },
    uid: { type: "number" },
    seq: { type: "number" },
  },
  required: ["destination"],
};

export const copyMessageOutputSchema = {
  type: "object" as const,
  properties: {
    path: { type: "string" },
    destination: { type: "string" },
    uidValidity: { type: ["string", "null"] },
    uidMap: { type: "object", additionalProperties: { type: "number" } },
  },
  required: ["path", "destination"],
};

export const searchMailboxOutputSchema = {
  type: ["array", "boolean", "null"],
  items: { type: "number" },
};

export const downloadMessageOutputSchema = {
  type: "object" as const,
  properties: {
    meta: {
      type: "object",
      properties: {
        expectedSize: { type: "number" },
        contentType: { type: "string" },
        charset: { type: "string" },
        disposition: { type: ["string", "boolean"] },
        filename: { type: "string" },
        encoding: { type: "string" },
        flowed: { type: "boolean" },
        delSp: { type: "boolean" },
      },
    },
    message: {
      type: "object",
      properties: {
        headers: { type: "object" },
        attachments: {
          type: "array",
          items: {
            type: "object",
            properties: {
              file: {
                type: "object",
                properties: {
                  contentType: { type: "string" },
                  data: {},
                },
                required: ["contentType", "data"],
              },
            },
            required: ["file"],
          },
        },
        attachmentsMetadata: {
          type: "array",
          items: {
            type: "object",
            properties: {
              filename: { type: "string" },
              size: { type: "number" },
              checksum: { type: "string" },
              headers: { type: "object" },
              related: { type: "boolean" },
            },
          },
        },
        text: { type: "string" },
        html: { type: ["string", "boolean"] },
      },
      required: ["headers", "attachments", "attachmentsMetadata", "html"],
    },
  },
  required: ["meta", "message"],
};
