import { odataCollectionProperties, odataEntityAnnotations } from "./common";

const itemLedgerEntryShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    entryNumber: { type: "integer" },
    itemNumber: { type: "string" },
    postingDate: { type: "string", format: "date" },
    entryType: { type: "string" },
    sourceNumber: { type: "string" },
    sourceType: { type: "string" },
    documentNumber: { type: "string" },
    documentType: { type: "string" },
    description: { type: "string" },
    quantity: { type: "number" },
    salesAmountActual: { type: "number" },
    costAmountActual: { type: "number" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
  },
};

const itemLedgerEntryRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...itemLedgerEntryShape.properties },
  required: ["id"],
};

export const getItemLedgerEntryOutputSchema = itemLedgerEntryRecordSchema;

export const listItemLedgerEntriesOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...itemLedgerEntryShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};
