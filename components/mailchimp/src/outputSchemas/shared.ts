export const resourceLinksSchema = {
  type: "array" as const,
  items: {
    type: "object",
    properties: {
      href: {
        type: "string",
      },
      method: {
        type: "string",
        enum: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"],
      },
      rel: {
        type: "string",
      },
      schema: {
        type: "string",
      },
      targetSchema: {
        type: "string",
      },
    },
  },
};

export const deleteResultSchema = {
  type: "object" as const,
  properties: {
    success: { type: "boolean", enum: [true] },
    id: { type: "string" },
    message: { type: "string" },
  },
  required: ["success", "id", "message"],
};
