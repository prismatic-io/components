import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { toOptionalString } from "../utils/clean";
import {
  address1,
  address2,
  city,
  company,
  connectionInput,
  country,
  email,
  fetchAll,
  pagination,
  postalCode,
  storeId,
} from "./common";

const firstName = input({
  label: "First Name",
  type: "string",
  required: false,
  placeholder: "Enter first name",
  example: "John",
  comments: "The customer's given name, used in personalized emails.",
  clean: toOptionalString,
});

const lastName = input({
  label: "Last Name",
  type: "string",
  required: false,
  placeholder: "Enter last name",
  example: "Doe",
  comments: "The customer's family name, used in personalized emails.",
  clean: toOptionalString,
});

const customerId = input({
  label: "Customer ID",
  type: "string",
  required: false,
  placeholder: "Enter customer ID",
  example: "cust_abc123xyz",
  comments: "The unique identifier for the customer.",
  dataSource: "selectCustomer",
  clean: toOptionalString,
});

const optInStatus = input({
  label: "Opt In Status",
  type: "boolean",
  required: true,
  default: "false",
  comments:
    "When true, the customer is opted-in to receive marketing communications. This value will not overwrite the opt-in status of pre-existing list members but will apply to new members added through the e-commerce API. Customers who don't opt in will be added as Transactional members.",
  clean: util.types.toBool,
});

const province = input({
  label: "Province",
  type: "string",
  required: false,
  placeholder: "Enter province",
  example: "British Columbia",
  comments: "The province name (primarily for Canadian addresses).",
  clean: toOptionalString,
});

const provinceCode = input({
  label: "Province Code",
  type: "string",
  required: false,
  placeholder: "Enter province code",
  example: "BC",
  comments: "The province code (primarily for Canadian addresses).",
  clean: toOptionalString,
});

const countryCode = input({
  label: "Country Code",
  type: "string",
  required: false,
  placeholder: "Enter country code",
  example: "US",
  comments: "The two-letter ISO country code (e.g., US, CA, GB).",
  clean: toOptionalString,
});

const address = structuredObjectInput({
  label: "Address",
  required: false,
  comments: "Street, city, state, postal code, and country.",
  inputs: {
    address1,
    address2,
    city,
    province,
    provinceCode,
    postalCode,
    country,
    countryCode,
  },
});

export const addCustomerInputs = {
  storeId: { ...storeId, required: true },
  customerId: { ...customerId, required: true },
  email: { ...email, required: true },
  optInStatus,
  company,
  firstName,
  lastName,
  address,
  connection: connectionInput,
};

export const deleteCustomerInputs = {
  storeId: { ...storeId, required: true },
  customerId: { ...customerId, required: true },
  connection: connectionInput,
};

export const getCustomerInfoInputs = {
  storeId: { ...storeId, required: true },
  customerId: { ...customerId, required: true },
  connection: connectionInput,
};

export const listCustomersInputs = {
  storeId: { ...storeId, required: true },
  fetchAll,
  pagination,
  connection: connectionInput,
};

export const updateCustomerInputs = {
  storeId: { ...storeId, required: true },
  customerId: { ...customerId, required: true },
  optInStatus,
  company,
  firstName,
  lastName,
  address,
  connection: connectionInput,
};
