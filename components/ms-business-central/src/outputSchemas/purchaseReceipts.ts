import { odataCollectionProperties, odataEntityAnnotations } from "./common";

const purchaseReceiptShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    number: { type: "string" },
    invoiceDate: { type: "string", format: "date" },
    postingDate: { type: "string", format: "date" },
    dueDate: { type: "string", format: "date" },
    vendorNumber: { type: "string" },
    vendorName: { type: "string" },
    payToName: { type: "string" },
    payToContact: { type: "string" },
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
    currencyCode: { type: "string" },
    orderNumber: { type: "string" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
  },
};

const purchaseReceiptRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...purchaseReceiptShape.properties },
  required: ["id"],
};

export const getPurchaseReceiptOutputSchema = purchaseReceiptRecordSchema;

export const listPurchaseReceiptsOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...purchaseReceiptShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};
