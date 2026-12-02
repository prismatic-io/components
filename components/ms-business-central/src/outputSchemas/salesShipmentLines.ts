import { odataCollectionProperties, odataEntityAnnotations } from "./common";

const salesShipmentLineShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    documentId: { type: "string" },
    documentNo: { type: "string" },
    sequence: { type: "integer" },
    lineType: { type: "string" },
    lineObjectNumber: { type: "string" },
    description: { type: "string" },
    description2: { type: "string" },
    unitOfMeasureCode: { type: "string" },
    unitPrice: { type: "number" },
    quantity: { type: "number" },
    discountPercent: { type: "number" },
    taxPercent: { type: "number" },
    shipmentDate: { type: "string", format: "date" },
  },
};

const salesShipmentLineRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...salesShipmentLineShape.properties },
  required: ["id"],
};

export const getSalesShipmentLinesOutputSchema = salesShipmentLineRecordSchema;

export const listSalesShipmentLinesOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: {
      type: "array",
      items: { ...salesShipmentLineShape, required: [], additionalProperties: true },
    },
  },
  required: ["value"],
};
