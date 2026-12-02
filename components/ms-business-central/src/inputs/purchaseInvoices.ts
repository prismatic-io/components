import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { BOOLEAN_INPUT_MODEL } from "../constants";
import { cleanBooleanInput, cleanNumberInput, cleanStringInput } from "../utils";
import { companyId, connectionInput, fetchAll, odataQueryParams } from "./common";

const purchaseInvoiceId = input({
  label: "Purchase Invoice ID",
  type: "string",
  comments: "The unique identifier of the purchase invoice.",
  required: true,
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter purchase invoice ID",
  dataSource: "selectPurchaseInvoice",
  clean: util.types.toString,
});

const vendorId = input({
  label: "Vendor ID",
  type: "string",
  comments: "The unique identifier of the vendor for this invoice.",
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter vendor ID",
  required: false,
  dataSource: "selectVendor",
  clean: cleanStringInput,
});

const vendorNumber = input({
  label: "Vendor Number",
  type: "string",
  comments: "Specifies the vendor's number.",
  example: "20000",
  placeholder: "Enter vendor number",
  required: true,
  clean: util.types.toString,
});

const invoiceDate = input({
  label: "Invoice Date",
  type: "string",
  comments: "The date of the invoice, in YYYY-MM-DD format.",
  example: "2024-01-15",
  placeholder: "Enter invoice date (YYYY-MM-DD)",
  required: false,
  clean: cleanStringInput,
});

const postingDate = input({
  label: "Posting Date",
  type: "string",
  comments: "The date the invoice posts to the ledger, in YYYY-MM-DD format.",
  example: "2024-01-15",
  placeholder: "Enter posting date (YYYY-MM-DD)",
  required: false,
  clean: cleanStringInput,
});

const dueDate = input({
  label: "Due Date",
  type: "string",
  comments: "The date payment of the invoice is due, in YYYY-MM-DD format.",
  example: "2024-02-15",
  placeholder: "Enter due date (YYYY-MM-DD)",
  required: false,
  clean: cleanStringInput,
});

const invoiceDates = structuredObjectInput({
  label: "Invoice Dates",
  required: false,
  comments: "Invoice, posting, and due dates.",
  inputs: { invoiceDate, postingDate, dueDate },
});

const vendorInvoiceNumber = input({
  label: "Vendor Invoice Number",
  type: "string",
  comments: "The vendor's invoice number.",
  example: "INV-001",
  placeholder: "Enter vendor invoice number",
  required: false,
  clean: cleanStringInput,
});

const payToVendorId = input({
  label: "Pay To Vendor ID",
  type: "string",
  comments: "The unique identifier of the vendor to pay to.",
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter pay-to vendor ID",
  required: false,
  dataSource: "selectVendor",
  clean: cleanStringInput,
});

const payToVendorNumber = input({
  label: "Pay To Vendor Number",
  type: "string",
  comments: "Specifies the number of the vendor to pay to.",
  example: "20000",
  placeholder: "Enter pay-to vendor number",
  required: false,
  clean: cleanStringInput,
});

const shipToName = input({
  label: "Ship To Name",
  type: "string",
  comments: "The name for the ship-to address.",
  example: "My Company",
  placeholder: "Enter ship-to name",
  required: false,
  clean: cleanStringInput,
});

const shipToContact = input({
  label: "Ship To Contact",
  type: "string",
  comments: "The contact name for the ship-to address.",
  example: "John Doe",
  placeholder: "Enter ship-to contact",
  required: false,
  clean: cleanStringInput,
});

const buyFromAddressLine1 = input({
  label: "Buy From Address Line 1",
  type: "string",
  comments: "The first line of the buy-from address.",
  example: "100 Day Drive",
  placeholder: "Enter buy-from address line 1",
  required: false,
  clean: cleanStringInput,
});

const buyFromAddressLine2 = input({
  label: "Buy From Address Line 2",
  type: "string",
  comments: "The second line of the buy-from address.",
  required: false,
  example: "Suite 200",
  placeholder: "Enter address line 2",
  clean: cleanStringInput,
});

const buyFromCity = input({
  label: "Buy From City",
  type: "string",
  comments: "The city of the buy-from address.",
  example: "Chicago",
  placeholder: "Enter buy-from city",
  required: false,
  clean: cleanStringInput,
});

const buyFromState = input({
  label: "Buy From State",
  type: "string",
  comments: "The state of the buy-from address.",
  example: "IL",
  placeholder: "Enter buy-from state",
  required: false,
  clean: cleanStringInput,
});

const buyFromCountry = input({
  label: "Buy From Country",
  type: "string",
  comments: "The country of the buy-from address.",
  example: "US",
  placeholder: "Enter buy-from country",
  required: false,
  clean: cleanStringInput,
});

const buyFromPostCode = input({
  label: "Buy From Post Code",
  type: "string",
  comments: "The postal code of the buy-from address.",
  example: "61236",
  placeholder: "Enter buy-from postal code",
  required: false,
  clean: cleanStringInput,
});

const buyFromAddress = structuredObjectInput({
  label: "Buy From Address",
  required: false,
  comments: "Buy-from street, city, state, postal code, and country.",
  inputs: {
    buyFromAddressLine1,
    buyFromAddressLine2,
    buyFromCity,
    buyFromState,
    buyFromPostCode,
    buyFromCountry,
  },
});

const currencyId = input({
  label: "Currency ID",
  type: "string",
  comments: "The unique identifier of the currency.",
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter currency ID",
  required: false,
  clean: cleanStringInput,
});

const currencyCode = input({
  label: "Currency Code",
  type: "string",
  comments: "The currency code.",
  example: "USD",
  placeholder: "Enter currency code",
  required: false,
  clean: cleanStringInput,
});

const pricesIncludeTax = input({
  label: "Prices Include Tax",
  type: "boolean",
  comments: "When true, the prices on the invoice include tax.",
  required: false,
  clean: util.types.toBool,
});

const discountAmount = input({
  label: "Discount Amount",
  type: "string",
  comments: "The discount amount for the invoice.",
  example: "0",
  placeholder: "Enter discount amount",
  required: false,
  clean: cleanNumberInput,
});

export const listPurchaseInvoicesInputs = {
  connection: connectionInput,
  companyId,
  fetchAll,
  odataQueryParams,
};

export const getPurchaseInvoiceInputs = {
  connection: connectionInput,
  companyId,
  purchaseInvoiceId,
};

export const createPurchaseInvoiceInputs = {
  connection: connectionInput,
  companyId: {
    ...companyId,
    comments: "The ID of the company to create the purchase invoice in.",
  },
  vendorNumber,
  vendorId,
  invoiceDates,
  vendorInvoiceNumber,
  payToVendorId,
  payToVendorNumber,
  shipToName,
  shipToContact,
  buyFromAddress,
  currencyId,
  currencyCode,
  pricesIncludeTax,
  discountAmount,
};

export const updatePurchaseInvoiceInputs = {
  connection: connectionInput,
  companyId: {
    ...companyId,
    comments: "The ID of the company to which the purchase invoice belongs.",
  },
  purchaseInvoiceId,
  vendorId,
  vendorNumber: { ...vendorNumber, required: false, clean: cleanStringInput },
  invoiceDates,
  vendorInvoiceNumber,
  payToVendorId,
  payToVendorNumber,
  shipToName,
  shipToContact,
  buyFromAddress,
  currencyId,
  currencyCode,
  pricesIncludeTax: {
    ...pricesIncludeTax,
    required: false,
    clean: cleanBooleanInput,
    type: "string" as const,
    model: BOOLEAN_INPUT_MODEL,
  },
  discountAmount,
};

export const deletePurchaseInvoiceInputs = {
  connection: connectionInput,
  companyId,
  purchaseInvoiceId,
};

export const postPurchaseInvoiceInputs = {
  connection: connectionInput,
  companyId,
  purchaseInvoiceId,
};
