import { odataCollectionProperties, odataEntityAnnotations } from "./common";

const salesShipmentShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    number: { type: "string" },
    externalDocumentNumber: { type: "string" },
    invoiceDate: { type: "string", format: "date" },
    postingDate: { type: "string", format: "date" },
    dueDate: { type: "string", format: "date" },
    customerPurchaseOrderReference: { type: "string" },
    customerId: { type: "string" },
    customerNumber: { type: "string" },
    customerName: { type: "string" },
    billToCustomerId: { type: "string" },
    billToName: { type: "string" },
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
    currencyCode: { type: "string" },
    orderNumber: { type: "string" },
    paymentTermsCode: { type: "string" },
    shipmentMethodCode: { type: "string" },
    salesperson: { type: "string" },
    pricesIncludeTax: { type: "boolean" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
    phoneNumber: { type: "string" },
    email: { type: "string" },
  },
};

const salesShipmentRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...salesShipmentShape.properties },
  required: ["id"],
};

export const getSaleShipmentOutputSchema = salesShipmentRecordSchema;

export const listSaleShipmentsOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...salesShipmentShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};
