export const labelSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    messageListVisibility: { type: "string", enum: ["show", "hide"] },
    labelListVisibility: {
      type: "string",
      enum: ["labelShow", "labelShowIfUnread", "labelHide"],
    },
    type: { type: "string", enum: ["system", "user"] },
    messagesTotal: { type: "integer", format: "int32" },
    messagesUnread: { type: "integer", format: "int32" },
    threadsTotal: { type: "integer", format: "int32" },
    threadsUnread: { type: "integer", format: "int32" },
    color: {
      type: "object",
      properties: {
        backgroundColor: { type: "string" },
        textColor: { type: "string" },
      },
      required: [],
    },
  },
  required: [],
};

export const getLabelByNameOutputSchema = labelSchema;

export const listLabelsOutputSchema = {
  type: "object" as const,
  properties: {
    labels: { type: "array", items: labelSchema },
  },
  required: [],
};
