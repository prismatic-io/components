import { deleteResultSchema, odataCollectionProperties, odataEntityAnnotations } from "./common";

const purchaseOrderShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    number: { type: "string" },
    orderDate: { type: "string", format: "date" },
    postingDate: { type: "string", format: "date" },
    vendorId: { type: "string" },
    vendorNumber: { type: "string" },
    vendorName: { type: "string" },
    payToName: { type: "string" },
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
    payToAddressLine1: { type: "string" },
    payToAddressLine2: { type: "string" },
    payToCity: { type: "string" },
    payToCountry: { type: "string" },
    payToState: { type: "string" },
    payToPostCode: { type: "string" },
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
    purchaser: { type: "string" },
    requestedReceiptDate: { type: "string", format: "date" },
    discountAmount: { type: "number" },
    discountAppliedBeforeTax: { type: "boolean" },
    totalAmountExcludingTax: { type: "number" },
    totalTaxAmount: { type: "number" },
    totalAmountIncludingTax: { type: "number" },
    fullyReceived: { type: "boolean" },
    status: { type: "string" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
    dueDate: { type: "string" },
  },
};

const purchaseOrderRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...purchaseOrderShape.properties },
  required: ["id"],
};

export const getPurchaseOrderOutputSchema = purchaseOrderRecordSchema;

export const createPurchaseOrderOutputSchema = purchaseOrderRecordSchema;

export const updatePurchaseOrderOutputSchema = purchaseOrderRecordSchema;

export const listPurchaseOrdersOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...purchaseOrderShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};

export const deletePurchaseOrderOutputSchema = deleteResultSchema;
