import { deleteResultSchema, odataCollectionProperties, odataEntityAnnotations } from "./common";

const salesInvoiceShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    number: { type: "string" },
    externalDocumentNumber: { type: "string" },
    invoiceDate: { type: "string", format: "date" },
    postingDate: { type: "string", format: "date" },
    dueDate: { type: "string", format: "date" },
    promisedPayDate: { type: "string", format: "date" },
    customerPurchaseOrderReference: { type: "string" },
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
    currencyId: { type: "string" },
    shortcutDimension1Code: { type: "string" },
    shortcutDimension2Code: { type: "string" },
    currencyCode: { type: "string" },
    orderId: { type: "string" },
    orderNumber: { type: "string" },
    paymentTermsId: { type: "string" },
    shipmentMethodId: { type: "string" },
    salesperson: { type: "string" },
    disputeStatusId: { type: "string" },
    disputeStatus: { type: "string" },
    pricesIncludeTax: { type: "boolean" },
    remainingAmount: { type: "number" },
    discountAmount: { type: "number" },
    discountAppliedBeforeTax: { type: "boolean" },
    totalAmountExcludingTax: { type: "number" },
    totalTaxAmount: { type: "number" },
    totalAmountIncludingTax: { type: "number" },
    status: { type: "string" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
    phoneNumber: { type: "string" },
    email: { type: "string" },
  },
};

const salesInvoiceRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...salesInvoiceShape.properties },
  required: ["id"],
};

export const getSalesInvoiceOutputSchema = salesInvoiceRecordSchema;

export const createSalesInvoiceOutputSchema = salesInvoiceRecordSchema;

export const updateSalesInvoiceOutputSchema = salesInvoiceRecordSchema;

export const listSalesInvoicesOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...salesInvoiceShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};

export const deleteSalesInvoiceOutputSchema = deleteResultSchema;
