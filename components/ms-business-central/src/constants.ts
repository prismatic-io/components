export const BOOLEAN_INPUT_MODEL = ["True", "False"].map((value) => ({
  value: value.toLowerCase(),
  label: value,
}));

export const API_VERSION = "v2.0";

export const IF_MATCH_ANY = { "If-Match": "*" };

export const ATTACHMENT_PARENT_TYPES = [
  "Journal",
  "Sales Order",
  "Sales Quote",
  "Sales Credit",
  "Sales Credit Memo",
  "Sales Invoice",
  "Purchase Invoice",
] as const;

export const SUCCESS_PAYLOAD = {
  data: {
    message: "Success",
  },
};

export const POLL_RESOURCE_CONFIG: Record<string, { endpoint: string; label: string }> = {
  items: { endpoint: "items", label: "Items" },
  customers: { endpoint: "customers", label: "Customers" },
  vendors: { endpoint: "vendors", label: "Vendors" },
  salesOrders: { endpoint: "salesOrders", label: "Sales Orders" },
  salesInvoices: { endpoint: "salesInvoices", label: "Sales Invoices" },
  salesShipments: { endpoint: "salesShipments", label: "Sales Shipments" },
  purchaseOrders: { endpoint: "purchaseOrders", label: "Purchase Orders" },
  purchaseInvoices: { endpoint: "purchaseInvoices", label: "Purchase Invoices" },
  purchaseReceipts: { endpoint: "purchaseReceipts", label: "Purchase Receipts" },
  accounts: { endpoint: "accounts", label: "Accounts" },
};

export const TRIGGER_BATCH_SIZE = 50;

export const LOOK_BACK_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export const MAX_POLL_PAGES = 100;
