import { input, util } from "@prismatic-io/spectral";
import { companyId, connectionInput, fetchAll, odataQueryParams } from "./common";

const purchaseReceiptLineId = input({
  label: "Purchase Receipt Line ID",
  comments: "The unique identifier of the purchase receipt line.",
  placeholder: "Enter purchase receipt line ID",
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  type: "string",
  required: true,
  dataSource: "selectPurchaseReceiptLine",
  clean: util.types.toString,
});

export const getPurchaseReceiptLineInputs = {
  connection: connectionInput,
  companyId,
  purchaseReceiptLineId,
};

export const listPurchaseReceiptLinesInputs = {
  connection: connectionInput,
  companyId,
  fetchAll,
  odataQueryParams,
};
