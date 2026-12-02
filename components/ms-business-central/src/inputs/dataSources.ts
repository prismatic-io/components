import { companyId, connectionInput, odataParams, purchaseOrderId } from "./common";

export const listCompaniesInputs = {
  connection: connectionInput,
};

export const listCustomersInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const listItemsInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
  $filter: odataParams.$filter,
};

export const listSalesInvoicesInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const listSalesOrdersInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const listSalesShipmentInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const selectAccountInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const selectGeneralLedgerEntryInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const selectItemLedgerEntryInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const selectPurchaseInvoiceInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const selectPurchaseOrderInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const selectPurchaseOrderLineInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
  purchaseOrderId: { ...purchaseOrderId, dataSource: undefined },
};

export const selectPurchaseReceiptInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const selectPurchaseReceiptLineInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const selectSalesShipmentLineInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};

export const selectSubscriptionInputs = {
  connection: connectionInput,
};

export const selectVendorInputs = {
  connection: connectionInput,
  companyId: { ...companyId, dataSource: undefined },
};
