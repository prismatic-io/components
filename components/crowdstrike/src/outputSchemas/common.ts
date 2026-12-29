export const falconWritesSchema = {
  type: "object" as const,
  properties: {
    resources_affected: { type: "integer" as const },
  },
  required: ["resources_affected"],
};

export const falconQuotaSchema = {
  type: "object" as const,
  properties: {
    total: { type: "integer" as const },
    used: { type: "integer" as const },
  },
  required: ["total", "used"],
};

export const falconMetaSchema = {
  type: "object" as const,
  properties: {
    query_time: { type: "number" as const },
    powered_by: { type: "string" as const },
    trace_id: { type: "string" as const },
    writes: falconWritesSchema,
    pagination: {
      type: "object" as const,
      properties: {
        offset: { type: "integer" as const },
        limit: { type: "integer" as const },
        total: { type: "integer" as const },
      },
    },
  },
};

export const falconCursorMetaSchema = {
  type: "object" as const,
  properties: {
    query_time: { type: "number" as const },
    powered_by: { type: "string" as const },
    trace_id: { type: "string" as const },
    quota: falconQuotaSchema,
    pagination: {
      type: "object" as const,
      properties: {
        after: { type: "string" as const },
        limit: { type: "integer" as const },
        total: { type: "integer" as const },
      },
    },
  },
};

export const falconErrorsSchema = {
  type: "array" as const,
  items: {
    type: "object" as const,
    properties: {
      code: { type: "integer" as const },
      message: { type: "string" as const },
      id: { type: "string" as const },
    },
    required: ["code", "message"],
  },
};

export const falconEnvelope = <TItems>(items: TItems) => ({
  type: "object" as const,
  properties: {
    meta: falconMetaSchema,
    resources: { type: "array" as const, items },
    errors: falconErrorsSchema,
  },
});

export const falconResourceList = <TItems>(items: TItems) => ({
  type: "object" as const,
  properties: {
    resources: { type: "array" as const, items },
    meta: falconMetaSchema,
  },
});

export const falconResources = <TItems>(items: TItems) => ({
  type: "object" as const,
  properties: {
    resources: { type: "array" as const, items },
  },
});

export const identifierSchema = { type: "string" as const };
