export const dataverseRecordSchema = {
  type: "object" as const,
  properties: {
    "@odata.context": { type: "string" },
    oDataContext: { type: "string" },
    "@odata.etag": { type: "string" },
  },
  required: ["@odata.context", "oDataContext"],
  additionalProperties: true,
};

export const dataverseRowItemSchema = {
  type: "object" as const,
  properties: { "@odata.etag": { type: "string" } },
  required: [],
  additionalProperties: true,
};
