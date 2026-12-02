import { deleteResultSchema, odataCollectionProperties, odataEntityAnnotations } from "./common";

const attachmentShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    parentId: { type: "string" },
    fileName: { type: "string" },
    byteSize: { type: "integer" },
    attachmentContent: { type: "string" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
    parentType: { type: "string" },
  },
};

const attachmentRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...attachmentShape.properties },
  required: ["id"],
};

export const getAttachmentOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: { type: "array", items: attachmentShape },
  },
  required: ["value"],
};

export const createAttachmentOutputSchema = attachmentRecordSchema;

export const deleteAttachmentOutputSchema = deleteResultSchema;

export const updateAttachmentOutputSchema = {
  type: "object" as const,
  properties: {
    message: { type: "string", enum: ["Success"] },
  },
  required: ["message"],
};
