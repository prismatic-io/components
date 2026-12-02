import { input, util } from "@prismatic-io/spectral";
import { cleanStringInput } from "../utils";
import {
  additionalProperties,
  companyId,
  connectionInput,
  customerId,
  fetchAll,
  odataQueryParams,
  salesOrderCurrencyCode,
  salesOrderShipToAddressLine1,
  salesOrderShipToName,
} from "./common";

const salesOrderId = input({
  label: "Sales Order ID",
  comments: "The unique identifier of the sales order.",
  type: "string",
  example: "f1678e37-e50b-ef11-9f8e-6045bdc8c192",
  placeholder: "Enter sales order ID",
  required: true,
  dataSource: "listSalesOrders",
  clean: util.types.toString,
});

const customerNumber = input({
  label: "Customer Number",
  required: false,
  comments: "The customer number for the sales order.",
  type: "string",
  example: "10000",
  placeholder: "Enter customer number",
  clean: cleanStringInput,
});

const billToCustomerId = input({
  label: "Bill To Customer ID",
  required: false,
  comments: "The customer ID for the bill to customer.",
  type: "string",
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter bill to customer ID",
  dataSource: "listCustomers",
  clean: cleanStringInput,
});

const sellToAddressLine1 = input({
  label: "Sell To Address Line 1",
  required: false,
  comments: "The first line of the sell to address.",
  type: "string",
  example: "123 Main St",
  placeholder: "Enter sell to address line 1",
  clean: cleanStringInput,
});

const email = input({
  label: "Customer Email Address",
  required: false,
  comments: "The email address for the sales order.",
  type: "string",
  example: "robert.jr@example.com",
  placeholder: "Enter email address",
  clean: cleanStringInput,
});

export const listSalesOrdersInputs = {
  connection: connectionInput,
  companyId,
  fetchAll,
  odataQueryParams,
};

export const getSalesOrderInputs = {
  connection: connectionInput,
  companyId,
  salesOrderId,
};

export const createSalesOrderInputs = {
  connection: connectionInput,
  companyId,
  customerId,
  customerNumber,
  billToCustomerId,
  shipToName: salesOrderShipToName,
  sellToAddressLine1,
  shipToAddressLine1: salesOrderShipToAddressLine1,
  currencyCode: salesOrderCurrencyCode,
  email,
  additionalProperties: {
    ...additionalProperties,
    example: JSON.stringify(
      {
        orderDate: "2024-03-02",
        postingDate: "2024-03-02",
        pricesIncludeTax: false,
      },
      null,
      2,
    ),
  },
};

export const updateSalesOrderInputs = {
  connection: connectionInput,
  companyId,
  salesOrderId,
  customerId: {
    ...customerId,
    required: false,
    clean: cleanStringInput,
  },
  customerNumber,
  billToCustomerId,
  shipToName: salesOrderShipToName,
  sellToAddressLine1,
  shipToAddressLine1: salesOrderShipToAddressLine1,
  currencyCode: salesOrderCurrencyCode,
  email,
  additionalProperties: {
    ...additionalProperties,
    example: JSON.stringify(
      {
        orderDate: "2024-03-02",
        postingDate: "2024-03-02",
        pricesIncludeTax: false,
      },
      null,
      2,
    ),
  },
};

export const deleteSalesOrderInputs = {
  connection: connectionInput,
  companyId,
  salesOrderId,
};
