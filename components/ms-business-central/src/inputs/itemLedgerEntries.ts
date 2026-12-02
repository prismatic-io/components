import { input, util } from "@prismatic-io/spectral";
import { companyId, connectionInput, fetchAll, odataQueryParams } from "./common";

const itemLedgerEntryId = input({
  label: "Item Ledger Entry ID",
  type: "string",
  comments: "The unique identifier of the item ledger entry.",
  required: true,
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter item ledger entry ID",
  dataSource: "selectItemLedgerEntry",
  clean: util.types.toString,
});

export const listItemLedgerEntriesInputs = {
  connection: connectionInput,
  companyId,
  fetchAll,
  odataQueryParams,
};

export const getItemLedgerEntryInputs = {
  connection: connectionInput,
  companyId,
  itemLedgerEntryId,
};
