import { odataCollectionProperties, odataEntityAnnotations } from "./common";

const purchaseReceiptLineShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    documentId: { type: "string" },
    sequence: { type: "integer" },
    lineType: { type: "string" },
    lineObjectNumber: { type: "string" },
    description: { type: "string" },
    description2: { type: "string" },
    unitOfMeasureCode: { type: "string" },
    unitCost: { type: "number" },
    quantity: { type: "number" },
    discountPercent: { type: "number" },
    taxPercent: { type: "number" },
    expectedReceiptDate: { type: "string", format: "date" },
  },
};

const purchaseReceiptLineRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...purchaseReceiptLineShape.properties },
  required: ["id"],
};

export const getPurchaseReceiptLineOutputSchema = purchaseReceiptLineRecordSchema;

export const listPurchaseReceiptLinesOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...purchaseReceiptLineShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};
