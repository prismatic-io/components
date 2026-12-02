import { deleteResultSchema, odataCollectionProperties, odataEntityAnnotations } from "./common";

const customerShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    number: { type: "string" },
    displayName: { type: "string" },
    type: { type: "string" },
    addressLine1: { type: "string" },
    addressLine2: { type: "string" },
    city: { type: "string" },
    state: { type: "string" },
    country: { type: "string" },
    postalCode: { type: "string" },
    phoneNumber: { type: "string" },
    email: { type: "string" },
    website: { type: "string" },
    salespersonCode: { type: "string" },
    balanceDue: { type: "number" },
    creditLimit: { type: "number" },
    taxLiable: { type: "boolean" },
    taxAreaId: { type: "string" },
    taxAreaDisplayName: { type: "string" },
    taxRegistrationNumber: { type: "string" },
    currencyId: { type: "string" },
    currencyCode: { type: "string" },
    paymentTermsId: { type: "string" },
    shipmentMethodId: { type: "string" },
    paymentMethodId: { type: "string" },
    blocked: { type: "string" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
  },
};

const customerRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...customerShape.properties },
  required: ["id"],
};

export const getCustomerOutputSchema = customerRecordSchema;

export const createCustomerOutputSchema = customerRecordSchema;

export const updateCustomerOutputSchema = customerRecordSchema;

export const listCustomersOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...customerShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};

export const deleteCustomerOutputSchema = deleteResultSchema;
