import { odataCollectionProperties, odataEntityAnnotations } from "./common";

const companyShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    systemVersion: { type: "string" },
    timestamp: { type: "integer" },
    name: { type: "string" },
    displayName: { type: "string" },
    businessProfileId: { type: "string" },
    systemCreatedAt: { type: "string", format: "date-time" },
    systemCreatedBy: { type: "string" },
    systemModifiedAt: { type: "string", format: "date-time" },
    systemModifiedBy: { type: "string" },
  },
};

const companyInformationShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    displayName: { type: "string" },
    addressLine1: { type: "string" },
    addressLine2: { type: "string" },
    city: { type: "string" },
    state: { type: "string" },
    country: { type: "string" },
    postalCode: { type: "string" },
    phoneNumber: { type: "string" },
    faxNumber: { type: "string" },
    email: { type: "string" },
    website: { type: "string" },
    taxRegistrationNumber: { type: "string" },
    currencyCode: { type: "string" },
    currentFiscalYearStartDate: { type: "string", format: "date" },
    industry: { type: "string" },
    experience: { type: "string" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
    "picture@odata.mediaReadLink": { type: "string" },
  },
};

const companyInformationRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...companyInformationShape.properties },
  required: ["id"],
};

export const listCompaniesOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...companyShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};

export const getCompanyInformationOutputSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...companyInformationShape.properties },
};

export const updateCompanyInformationOutputSchema = companyInformationRecordSchema;
