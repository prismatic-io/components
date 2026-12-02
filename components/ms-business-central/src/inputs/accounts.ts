import { input, util } from "@prismatic-io/spectral";
import { companyId, connectionInput, odataQueryParams } from "./common";

const accountId = input({
  label: "Account ID",
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter account ID",
  type: "string",
  required: true,
  comments: "The unique identifier of the general ledger account to retrieve.",
  dataSource: "selectAccount",
  clean: util.types.toString,
});

export const getAccountInputs = {
  connection: connectionInput,
  companyId,
  accountId,
};

export const listAccountsInputs = {
  connection: connectionInput,
  companyId,
  odataQueryParams,
};
