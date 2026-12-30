const messagePartFieldsSchema = {
  partId: { type: "string" },
  mimeType: { type: "string" },
  filename: { type: "string" },
};

export const messagePartHeaderSchema = {
  type: "object" as const,
  properties: {
    name: { type: "string" },
    value: { type: "string" },
  },
  required: [],
};

export const messagePartBodySchema = {
  type: "object" as const,
  properties: {
    attachmentId: { type: "string" },
    size: { type: "integer", format: "int32" },
    data: { type: "string", format: "byte" },
  },
  required: [],
};

export const messagePartSchema = {
  type: "object" as const,
  properties: {
    ...messagePartFieldsSchema,
    headers: { type: "array", items: messagePartHeaderSchema },
    body: messagePartBodySchema,
    parts: {
      type: "array",
      items: {
        type: "object",
        properties: {
          ...messagePartFieldsSchema,
          headers: { type: "array", items: messagePartHeaderSchema },
          body: messagePartBodySchema,
          parts: { type: "array", items: { type: "object" } },
        },
        required: [],
      },
    },
  },
  required: [],
};

export const classificationLabelValueSchema = {
  type: "object" as const,
  properties: {
    labelId: { type: "string" },
    fields: {
      type: "array",
      items: {
        type: "object",
        properties: {
          fieldId: { type: "string" },
          selection: { type: "string" },
        },
        required: [],
      },
    },
  },
  required: [],
};

export const messageSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    threadId: { type: "string" },
    labelIds: { type: "array", items: { type: "string" } },
    snippet: { type: "string" },
    historyId: { type: "string", format: "uint64" },
    internalDate: { type: "string", format: "int64" },
    payload: messagePartSchema,
    sizeEstimate: { type: "integer", format: "int32" },
    raw: { type: "string", format: "byte" },
    classificationLabelValues: { type: "array", items: classificationLabelValueSchema },
  },
  required: [],
};

export const sendMessageOutputSchema = messageSchema;

export const trashMessageByIdOutputSchema = messageSchema;

export const unTrashMessageByIdOutputSchema = messageSchema;

export const updateLabelsOutputSchema = messageSchema;

export const getMessageByIdOutputSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    threadId: { type: "string" },
    labelIds: { type: "array", items: { type: "string" } },
    message: {
      type: "object" as const,
      properties: {
        headers: { type: "object", additionalProperties: true },
        attachments: {
          type: "array",
          items: {
            type: "object",
            properties: {
              contentType: { type: "string" },
              data: {},
            },
            required: [],
          },
        },
        text: { type: "string" },
        html: { type: ["string", "boolean"] },
      },
      required: [],
    },
  },
  required: [],
};

export const listMessagesOutputSchema = {
  type: "object" as const,
  properties: {
    messages: {
      type: "array",
      items: { ...messageSchema, additionalProperties: true },
    },
    nextPageToken: { type: "string" },
    resultSizeEstimate: { type: "integer", format: "uint32" },
  },
  required: [],
};
