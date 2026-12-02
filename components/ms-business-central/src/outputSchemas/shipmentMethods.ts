import { deleteResultSchema, odataEntityAnnotations } from "./common";

const shipmentMethodShape = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    code: { type: "string" },
    displayName: { type: "string" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
  },
};

const shipmentMethodRecordSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...shipmentMethodShape.properties },
  required: ["id"],
};

export const getShipmentMethodOutputSchema = shipmentMethodRecordSchema;

export const createShipmentMethodOutputSchema = shipmentMethodRecordSchema;

export const updateShipmentMethodOutputSchema = shipmentMethodRecordSchema;

export const deleteShipmentMethodOutputSchema = deleteResultSchema;
