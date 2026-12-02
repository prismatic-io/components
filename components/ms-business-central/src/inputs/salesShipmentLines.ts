import { input, util } from "@prismatic-io/spectral";
import { companyId, connectionInput, fetchAll, odataQueryParams } from "./common";

const salesShipmentLineId = input({
  label: "Sales Shipment Line ID",
  comments: "The ID of the sales shipment line object.",
  required: true,
  type: "string",
  placeholder: "Enter sales shipment line ID",
  example: "be90f4f2-1735-ef11-8409-6045bdfedf9a",
  dataSource: "selectSalesShipmentLine",
  clean: util.types.toString,
});

export const getSalesShipmentLinesInputs = {
  connection: connectionInput,
  companyId,

  salesShipmentLineId,
};

export const listSalesShipmentLinesInputs = {
  connection: connectionInput,
  companyId,
  fetchAll,
  odataQueryParams,
};
