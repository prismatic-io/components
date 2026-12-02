import { deleteResultSchema, odataCollectionProperties, odataEntityAnnotations } from "./common";

const salesOrderShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    number: { type: "string" },
    externalDocumentNumber: { type: "string" },
    orderDate: { type: "string", format: "date" },
    postingDate: { type: "string", format: "date" },
    customerId: { type: "string" },
    customerNumber: { type: "string" },
    customerName: { type: "string" },
    billToName: { type: "string" },
    billToCustomerId: { type: "string" },
    billToCustomerNumber: { type: "string" },
    shipToName: { type: "string" },
    shipToContact: { type: "string" },
    sellToAddressLine1: { type: "string" },
    sellToAddressLine2: { type: "string" },
    sellToCity: { type: "string" },
    sellToCountry: { type: "string" },
    sellToState: { type: "string" },
    sellToPostCode: { type: "string" },
    billToAddressLine1: { type: "string" },
    billToAddressLine2: { type: "string" },
    billToCity: { type: "string" },
    billToCountry: { type: "string" },
    billToState: { type: "string" },
    billToPostCode: { type: "string" },
    shipToAddressLine1: { type: "string" },
    shipToAddressLine2: { type: "string" },
    shipToCity: { type: "string" },
    shipToCountry: { type: "string" },
    shipToState: { type: "string" },
    shipToPostCode: { type: "string" },
    shortcutDimension1Code: { type: "string" },
    shortcutDimension2Code: { type: "string" },
    currencyId: { type: "string" },
    currencyCode: { type: "string" },
    pricesIncludeTax: { type: "boolean" },
    paymentTermsId: { type: "string" },
    shipmentMethodId: { type: "string" },
    salesperson: { type: "string" },
    partialShipping: { type: "boolean" },
    requestedDeliveryDate: { type: "string", format: "date" },
    discountAmount: { type: "number" },
    discountAppliedBeforeTax: { type: "boolean" },
    totalAmountExcludingTax: { type: "number" },
    totalTaxAmount: { type: "number" },
    totalAmountIncludingTax: { type: "number" },
    fullyShipped: { type: "boolean" },
    status: { type: "string" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
    phoneNumber: { type: "string" },
    email: { type: "string" },
  },
};

const salesOrderRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...salesOrderShape.properties },
  required: ["id"],
};

export const getSalesOrderOutputSchema = salesOrderRecordSchema;

export const createSalesOrderOutputSchema = salesOrderRecordSchema;

export const updateSalesOrderOutputSchema = salesOrderRecordSchema;

export const listSalesOrdersOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...salesOrderShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};

export const deleteSalesOrderOutputSchema = deleteResultSchema;
