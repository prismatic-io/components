import { input, util } from "@prismatic-io/spectral";
import { companyId, connectionInput, fetchAll, odataQueryParams } from "./common";

const purchaseReceiptId = input({
  label: "Purchase Receipt ID",
  comments: "The unique identifier of the purchase receipt.",
  placeholder: "Enter purchase receipt ID",
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  type: "string",
  required: true,
  dataSource: "selectPurchaseReceipt",
  clean: util.types.toString,
});

export const getPurchaseReceiptInputs = {
  connection: connectionInput,
  companyId,
  purchaseReceiptId,
};

export const listPurchaseReceiptsInputs = {
  connection: connectionInput,
  companyId,
  fetchAll,
  odataQueryParams,
};
