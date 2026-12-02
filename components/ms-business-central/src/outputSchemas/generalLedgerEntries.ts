import { odataCollectionProperties, odataEntityAnnotations } from "./common";

const generalLedgerEntryShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    entryNumber: { type: "integer" },
    postingDate: { type: "string", format: "date" },
    documentNumber: { type: "string" },
    documentType: { type: "string" },
    accountId: { type: "string" },
    accountNumber: { type: "string" },
    description: { type: "string" },
    debitAmount: { type: "number" },
    creditAmount: { type: "number" },
    additionalCurrencyDebitAmount: { type: "number" },
    additionalCurrencyCreditAmount: { type: "number" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
  },
};

const generalLedgerEntryRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...generalLedgerEntryShape.properties },
  required: ["id"],
};

export const getGeneralLedgerEntryOutputSchema = generalLedgerEntryRecordSchema;

export const listGeneralLedgerEntriesOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...generalLedgerEntryShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};
