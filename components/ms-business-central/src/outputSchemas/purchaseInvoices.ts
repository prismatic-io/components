import { deleteResultSchema, odataCollectionProperties, odataEntityAnnotations } from "./common";

const purchaseInvoiceShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    number: { type: "string" },
    postingDate: { type: "string", format: "date" },
    invoiceDate: { type: "string", format: "date" },
    dueDate: { type: "string", format: "date" },
    vendorInvoiceNumber: { type: "string" },
    vendorId: { type: "string" },
    vendorNumber: { type: "string" },
    vendorName: { type: "string" },
    payToName: { type: "string" },
    payToContact: { type: "string" },
    payToVendorId: { type: "string" },
    payToVendorNumber: { type: "string" },
    shipToName: { type: "string" },
    shipToContact: { type: "string" },
    buyFromAddressLine1: { type: "string" },
    buyFromAddressLine2: { type: "string" },
    buyFromCity: { type: "string" },
    buyFromCountry: { type: "string" },
    buyFromState: { type: "string" },
    buyFromPostCode: { type: "string" },
    shipToAddressLine1: { type: "string" },
    shipToAddressLine2: { type: "string" },
    shipToCity: { type: "string" },
    shipToCountry: { type: "string" },
    shipToState: { type: "string" },
    shipToPostCode: { type: "string" },
    payToAddressLine1: { type: "string" },
    payToAddressLine2: { type: "string" },
    payToCity: { type: "string" },
    payToCountry: { type: "string" },
    payToState: { type: "string" },
    payToPostCode: { type: "string" },
    shortcutDimension1Code: { type: "string" },
    shortcutDimension2Code: { type: "string" },
    currencyId: { type: "string" },
    currencyCode: { type: "string" },
    orderId: { type: "string" },
    orderNumber: { type: "string" },
    purchaser: { type: "string" },
    pricesIncludeTax: { type: "boolean" },
    discountAmount: { type: "number" },
    discountAppliedBeforeTax: { type: "boolean" },
    totalAmountExcludingTax: { type: "number" },
    totalTaxAmount: { type: "number" },
    totalAmountIncludingTax: { type: "number" },
    status: { type: "string" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
  },
};

const purchaseInvoiceRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...purchaseInvoiceShape.properties },
  required: ["id"],
};

export const getPurchaseInvoiceOutputSchema = purchaseInvoiceRecordSchema;

export const createPurchaseInvoiceOutputSchema = purchaseInvoiceRecordSchema;

export const updatePurchaseInvoiceOutputSchema = purchaseInvoiceRecordSchema;

export const listPurchaseInvoicesOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...purchaseInvoiceShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};

export const deletePurchaseInvoiceOutputSchema = deleteResultSchema;

export const postPurchaseInvoiceOutputSchema = deleteResultSchema;
