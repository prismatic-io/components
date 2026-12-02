import { input, util } from "@prismatic-io/spectral";
import { cleanStringInput } from "../utils";
import { companyId, connectionInput, shipmentMethodId } from "./common";

const shipmentCode = input({
  label: "Shipment Code",
  type: "string",
  required: true,
  comments: "The unique code for the shipment method.",
  example: "UPS-GND",
  placeholder: "Enter shipment code",
  clean: util.types.toString,
});

const shipmentMethodName = input({
  label: "Shipment Method Name",
  type: "string",
  required: true,
  comments: "The display name for the shipment method.",
  example: "UPS Ground",
  placeholder: "Enter shipment method name",
  clean: util.types.toString,
});

export const createShipmentMethodInputs = {
  connection: connectionInput,
  companyId,
  shipmentMethodName,
  shipmentCode,
};

export const getShipmentMethodInputs = {
  connection: connectionInput,
  companyId,
  shipmentMethodId,
};

export const updateShipmentMethodInputs = {
  connection: connectionInput,
  companyId,
  shipmentMethodId,
  shipmentMethodName: {
    ...shipmentMethodName,
    required: false,
    clean: cleanStringInput,
  },
  shipmentCode: {
    ...shipmentCode,
    required: false,
    clean: cleanStringInput,
  },
};

export const deleteShipmentMethodInputs = {
  connection: connectionInput,
  companyId,
  shipmentMethodId,
};
