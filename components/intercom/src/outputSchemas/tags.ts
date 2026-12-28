export const tagSchema = {
  type: "object" as const,
  properties: {
    type: { type: "string" },
    id: { type: "string" },
    name: { type: "string" },
    applied_at: { type: ["integer", "null"] },
    applied_by: {
      type: ["object", "null"],
      properties: {
        type: { type: "string" },
        id: { type: ["string", "null"] },
      },
    },
  },
};

const taggedRecordsSchema = {
  type: ["array", "null"],
  items: {
    type: "object",
    properties: {
      id: { type: "string" },
      tagged: { type: "boolean" },
    },
  },
};

export const createTagOutputSchema = {
  type: "object" as const,
  properties: {
    type: { type: "string" },
    id: { type: "string" },
    name: { type: "string" },
    users: taggedRecordsSchema,
    companies: taggedRecordsSchema,
  },
};

export const updateTagOutputSchema = {
  type: "object" as const,
  properties: { ...createTagOutputSchema.properties },
};

export const listTagsOutputSchema = {
  type: "object" as const,
  properties: {
    type: { type: "string", enum: ["list"] },
    data: { type: "array", items: tagSchema },
  },
};
