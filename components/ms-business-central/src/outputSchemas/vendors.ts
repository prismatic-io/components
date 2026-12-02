import { deleteResultSchema, odataCollectionProperties, odataEntityAnnotations } from "./common";

const vendorShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    number: { type: "string" },
    displayName: { type: "string" },
    addressLine1: { type: "string" },
    addressLine2: { type: "string" },
    city: { type: "string" },
    state: { type: "string" },
    country: { type: "string" },
    postalCode: { type: "string" },
    phoneNumber: { type: "string" },
    email: { type: "string" },
    website: { type: "string" },
    taxRegistrationNumber: { type: "string" },
    currencyId: { type: "string" },
    currencyCode: { type: "string" },
    irs1099Code: { type: "string" },
    paymentTermsId: { type: "string" },
    paymentMethodId: { type: "string" },
    taxLiable: { type: "boolean" },
    blocked: { type: "string" },
    balance: { type: "number" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
  },
};

const vendorRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...vendorShape.properties },
  required: ["id"],
};

export const getVendorOutputSchema = vendorRecordSchema;

export const createVendorOutputSchema = vendorRecordSchema;

export const updateVendorOutputSchema = vendorRecordSchema;

export const listVendorsOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...vendorShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};

export const deleteVendorOutputSchema = deleteResultSchema;
