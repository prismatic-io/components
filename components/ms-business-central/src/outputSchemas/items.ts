import { deleteResultSchema, odataCollectionProperties, odataEntityAnnotations } from "./common";

const itemShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    number: { type: "string" },
    displayName: { type: "string" },
    displayName2: { type: "string" },
    type: { type: "string" },
    itemCategoryId: { type: "string" },
    itemCategoryCode: { type: "string" },
    blocked: { type: "boolean" },
    gtin: { type: "string" },
    inventory: { type: "number" },
    unitPrice: { type: "number" },
    priceIncludesTax: { type: "boolean" },
    unitCost: { type: "number" },
    taxGroupId: { type: "string" },
    taxGroupCode: { type: "string" },
    baseUnitOfMeasureId: { type: "string" },
    baseUnitOfMeasureCode: { type: "string" },
    generalProductPostingGroupId: { type: "string" },
    generalProductPostingGroupCode: { type: "string" },
    inventoryPostingGroupId: { type: "string" },
    inventoryPostingGroupCode: { type: "string" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
  },
};

const itemRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...itemShape.properties },
  required: ["id"],
};

export const getItemOutputSchema = itemRecordSchema;

export const createItemOutputSchema = itemRecordSchema;

export const updateItemOutputSchema = itemRecordSchema;

export const listItemsOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...itemShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};

export const deleteItemOutputSchema = deleteResultSchema;
