import { input, util } from "@prismatic-io/spectral";
import { companyId, connectionInput, fetchAll, odataQueryParams } from "./common";

const saleShipmentId = input({
  label: "Sales Shipment ID",
  comments: "The unique identifier of the sales shipment to retrieve.",
  type: "string",
  required: true,
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter sales shipment ID",
  dataSource: "listSalesShipment",
  clean: util.types.toString,
});

export const getSaleShipmentInputs = {
  connection: connectionInput,
  companyId,
  saleShipmentId,
};

export const listSaleShipmentsInputs = {
  connection: connectionInput,
  companyId,
  fetchAll,
  odataQueryParams,
};
