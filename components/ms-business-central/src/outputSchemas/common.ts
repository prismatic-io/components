export const odataEntityAnnotations = {
  "@odata.context": { type: "string" },
  "@odata.etag": { type: "string" },
};

export const odataCollectionProperties = {
  "@odata.context": { type: "string" },
  "@odata.nextLink": { type: "string" },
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
