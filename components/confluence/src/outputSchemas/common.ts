export const versionSchema = {
  type: "object" as const,
  properties: {
    createdAt: { type: "string", format: "date-time" },
    message: { type: "string" },
    number: { type: "integer" },
    minorEdit: { type: "boolean" },
    authorId: { type: ["string", "null"] },
  },
  required: ["createdAt", "number", "minorEdit"],
};

export const bodyRepresentationSchema = {
  type: "object" as const,
  properties: {
    representation: { type: "string" },
    value: { type: "string" },
  },
};

export const optionalFieldCollectionSchema = <T>(items: T) => ({
  type: "object" as const,
  properties: {
    results: { type: "array", items },
    meta: {
      type: "object" as const,
      properties: {
        hasMore: { type: "boolean" },
        cursor: { type: "string" },
      },
    },
    _links: {
      type: "object" as const,
      properties: {
        self: { type: "string" },
      },
    },
  },
});

export const labelSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    prefix: { type: "string" },
  },
};

export const operationSchema = {
  type: "object" as const,
  properties: {
    operation: { type: "string" },
    targetType: { type: "string" },
  },
};
