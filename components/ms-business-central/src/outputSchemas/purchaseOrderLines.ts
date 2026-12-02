import { deleteResultSchema, odataCollectionProperties, odataEntityAnnotations } from "./common";

const purchaseOrderLineShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    documentId: { type: "string" },
    sequence: { type: "integer" },
    itemId: { type: "string" },
    accountId: { type: "string" },
    lineType: { type: "string" },
    lineObjectNumber: { type: "string" },
    description: { type: "string" },
    description2: { type: "string" },
    unitOfMeasureId: { type: "string" },
    unitOfMeasureCode: { type: "string" },
    quantity: { type: "number" },
    directUnitCost: { type: "number" },
    discountAmount: { type: "number" },
    discountPercent: { type: "number" },
    discountAppliedBeforeTax: { type: "boolean" },
    amountExcludingTax: { type: "number" },
    taxCode: { type: "string" },
    taxPercent: { type: "number" },
    totalTaxAmount: { type: "number" },
    amountIncludingTax: { type: "number" },
    invoiceDiscountAllocation: { type: "number" },
    netAmount: { type: "number" },
    netTaxAmount: { type: "number" },
    netAmountIncludingTax: { type: "number" },
    expectedReceiptDate: { type: "string", format: "date" },
    receivedQuantity: { type: "number" },
    invoicedQuantity: { type: "number" },
    invoiceQuantity: { type: "number" },
    receiveQuantity: { type: "number" },
    itemVariantId: { type: "string" },
    locationId: { type: "string" },
  },
};

const purchaseOrderLineRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...purchaseOrderLineShape.properties },
  required: ["id"],
};

export const getPurchaseOrderLineOutputSchema = purchaseOrderLineRecordSchema;

export const createPurchaseOrderLineOutputSchema = purchaseOrderLineRecordSchema;

export const updatePurchaseOrderLineOutputSchema = purchaseOrderLineRecordSchema;

export const listPurchaseOrderLinesOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...purchaseOrderLineShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};

export const deletePurchaseOrderLineOutputSchema = deleteResultSchema;
