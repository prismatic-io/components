const envelopeProperties = {
  headers: { type: "object", additionalProperties: { type: "string" } },
  status: { type: "integer" },
  statusText: { type: "string" },
  request: {
    type: "object",
    properties: { responseURL: { type: "string" } },
  },
};

const ENVELOPE_REQUIRED = ["headers", "status", "statusText", "request"];

export const buildEnvelopeSchema = <TData>(dataSchema: TData) => ({
  type: "object" as const,
  properties: { data: dataSchema, ...envelopeProperties },
  required: ["data", ...ENVELOPE_REQUIRED],
});

export const emptyBodyEnvelopeSchema = {
  type: "object" as const,
  properties: { data: { type: "string" }, ...envelopeProperties },
  required: ENVELOPE_REQUIRED,
};

export const eventReminderSchema = {
  type: "object" as const,
  properties: {
    method: {
      type: "string",
    },
    minutes: {
      type: "integer",
    },
  },
};

export const deleteResultSchema = {
  type: "object" as const,
  properties: {
    success: { type: "boolean" },
    id: { type: "string" },
    message: { type: "string" },
  },
  required: ["success", "message"],
};
