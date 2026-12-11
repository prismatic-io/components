export const taskReferenceSchema = {
  type: "object" as const,
  properties: {
    taskId: {
      type: "string",
    },
    url: {
      type: "string",
    },
  },
  required: [],
};

export const executionReferenceSchema = {
  type: "object" as const,
  properties: {
    executionId: {
      type: "string",
    },
    executionStatusUrl: {
      type: "string",
    },
    message: {
      type: "string",
    },
  },
  required: [],
};
