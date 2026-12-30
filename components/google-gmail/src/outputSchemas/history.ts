import { messageSchema } from "./messages";

export const historySchema = {
  type: "object" as const,
  properties: {
    id: { type: "string", format: "uint64" },
    messages: { type: "array", items: messageSchema },
    messagesAdded: {
      type: "array",
      items: {
        type: "object",
        properties: { message: messageSchema },
        required: [],
      },
    },
    messagesDeleted: {
      type: "array",
      items: {
        type: "object",
        properties: { message: messageSchema },
        required: [],
      },
    },
    labelsAdded: {
      type: "array",
      items: {
        type: "object",
        properties: {
          message: messageSchema,
          labelIds: { type: "array", items: { type: "string" } },
        },
        required: [],
      },
    },
    labelsRemoved: {
      type: "array",
      items: {
        type: "object",
        properties: {
          message: messageSchema,
          labelIds: { type: "array", items: { type: "string" } },
        },
        required: [],
      },
    },
  },
  required: [],
};

export const getEventHistoryOutputSchema = {
  type: "object" as const,
  properties: {
    history: { type: "array", items: historySchema },
    nextPageToken: { type: "string" },
    historyId: { type: "string", format: "uint64" },
  },
  required: [],
};
