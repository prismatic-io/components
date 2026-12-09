import {
  assetsObjectSchema,
  assetsObjectSchemaRecordSchema,
  assetsObjectTypeAttributeSchema,
  assetsObjectTypeSchema,
} from "./shared/assetsModels";
import { deleteResultSchema } from "./shared/common";

export const searchAssetObjectsOutputSchema = {
  type: "object" as const,
  properties: {
    startAt: { type: "integer" },
    maxResults: { type: "integer" },
    total: { type: "integer" },
    values: { type: "array", items: assetsObjectSchema },
    objectTypeAttributes: {
      type: "array",
      items: assetsObjectTypeAttributeSchema,
    },
    last: { type: "boolean" },
    isLast: { type: "boolean" },
  },
  required: ["startAt", "maxResults", "values"],
};

export const getAssetObjectOutputSchema = assetsObjectSchema;

export const createAssetObjectOutputSchema = assetsObjectSchema;

export const updateAssetObjectOutputSchema = assetsObjectSchema;

export const listAssetSchemasOutputSchema = {
  type: "object" as const,
  properties: {
    startAt: { type: "integer" },
    maxResults: { type: "integer" },
    total: { type: "integer" },
    values: { type: "array", items: assetsObjectSchemaRecordSchema },
    last: { type: "boolean" },
    isLast: { type: "boolean" },
  },
  required: ["startAt", "maxResults", "total", "values"],
};

export const getAssetSchemaOutputSchema = assetsObjectSchemaRecordSchema;

export const listSchemaObjectTypesOutputSchema = {
  type: "array",
  items: assetsObjectTypeSchema,
};

export const deleteAssetObjectOutputSchema = deleteResultSchema;
