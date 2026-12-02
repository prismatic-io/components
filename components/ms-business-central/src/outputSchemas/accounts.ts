import { odataCollectionProperties, odataEntityAnnotations } from "./common";

const accountShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    number: { type: "string" },
    displayName: { type: "string" },
    category: { type: "string" },
    subCategory: { type: "string" },
    blocked: { type: "boolean" },
    accountType: { type: "string" },
    directPosting: { type: "boolean" },
    netChange: { type: "number" },
    consolidationTranslationMethod: { type: "string" },
    consolidationDebitAccount: { type: "string" },
    consolidationCreditAccount: { type: "string" },
    excludeFromConsolidation: { type: "boolean" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
    incomeBalance: { type: "string" },
    debitCreditBalance: { type: "string" },
    totalBalance: { type: "number" },
    balance: { type: "number" },
  },
};

const accountRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...accountShape.properties },
  required: ["id"],
};

export const getAccountOutputSchema = accountRecordSchema;

export const listAccountsOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...accountShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};
