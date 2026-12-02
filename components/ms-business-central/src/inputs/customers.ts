import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { BOOLEAN_INPUT_MODEL } from "../constants";
import { cleanBooleanInput, cleanStringInput } from "../utils";
import {
  companyId,
  connectionInput,
  customerId,
  fetchAll,
  odataQueryParams,
  shipmentMethodId,
} from "./common";

const displayName = input({
  label: "Display Name",
  example: "Adatum Corporation",
  comments: "Specifies the customer's name.",
  placeholder: "Enter display name",
  required: true,
  type: "string",
  clean: util.types.toString,
});

const customerType = input({
  label: "Customer Type",
  type: "string",
  example: "Company",
  comments: "Specifies the type of customer.",
  placeholder: "Select customer type",
  model: ["Company", "Person"].map((value) => ({ value, label: value })),
  required: true,
  clean: util.types.toString,
});

const addressLine1 = input({
  label: "Address Line 1",
  type: "string",
  comments: "Specifies the first line of the customer's address.",
  example: "192 Market Square",
  placeholder: "Enter address line 1",
  required: true,
  clean: util.types.toString,
});

const addressLine2 = input({
  label: "Address Line 2",
  type: "string",
  comments: "Specifies the second line of the customer's address.",
  example: "Suite 200",
  placeholder: "Enter address line 2",
  required: false,
  clean: cleanStringInput,
});

const city = input({
  label: "City",
  type: "string",
  comments: "Specifies the city of the customer's address.",
  example: "Atlanta",
  placeholder: "Enter city",
  required: true,
  clean: util.types.toString,
});

const state = input({
  label: "State",
  type: "string",
  comments: "Specifies the state of the customer's address.",
  example: "GA",
  placeholder: "Enter state",
  required: true,
  clean: util.types.toString,
});

const country = input({
  label: "Country",
  type: "string",
  comments: "Specifies the country of the customer's address.",
  example: "US",
  placeholder: "Enter country",
  required: true,
  clean: util.types.toString,
});

const postalCode = input({
  label: "Postal Code",
  type: "string",
  comments: "Specifies the postal code of the customer's address.",
  example: "31772",
  placeholder: "Enter postal code",
  required: true,
  clean: util.types.toString,
});

const phoneNumber = input({
  label: "Phone Number",
  type: "string",
  comments: "Specifies the customer's phone number.",
  example: "+1 555-555-5555",
  placeholder: "Enter phone number",
  required: false,
  clean: cleanStringInput,
});

const email = input({
  label: "Email",
  type: "string",
  comments: "Specifies the customer's email address.",
  example: "robert.townes@contoso.com",
  placeholder: "Enter email address",
  required: true,
  clean: util.types.toString,
});

const website = input({
  label: "Website",
  type: "string",
  comments: "Specifies the customer's website.",
  example: "https://www.example.com",
  placeholder: "Enter website",
  required: false,
  clean: cleanStringInput,
});

const taxLiable = input({
  label: "Tax Liable",
  comments: "When true, the customer is liable for sales tax.",
  type: "boolean",
  required: true,
  clean: util.types.toBool,
});

const taxAreaId = input({
  label: "Tax Area Id",
  type: "string",
  comments: "Specifies which tax area the customer belongs to.",
  example: "90196a90-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter tax area ID",
  required: true,
  clean: util.types.toString,
});

const taxRegistrationNumber = input({
  label: "Tax Registration Number",
  type: "string",
  comments: "Specifies the customer's tax registration number.",
  placeholder: "Enter tax registration number",
  required: false,
  clean: cleanStringInput,
});

const currencyId = input({
  label: "Currency Id",
  type: "string",
  comments: "Specifies the currency used by the customer.",
  example: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter currency ID",
  required: true,
  clean: util.types.toString,
});

const currencyCode = input({
  label: "Currency Code",
  type: "string",
  comments: "Specifies the currency code used by the customer.",
  example: "USD",
  placeholder: "Enter currency code",
  required: true,
  clean: util.types.toString,
});

const paymentTermsId = input({
  label: "Payment Terms Id",
  type: "string",
  comments: "Specifies the payment terms used by the customer.",
  example: "04a5738a-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter payment terms ID",
  required: true,
  clean: util.types.toString,
});

const paymentMethodId = input({
  label: "Payment Method Id",
  type: "string",
  comments: "Specifies the payment method used by the customer.",
  example: "3b196a90-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter payment method ID",
  required: true,
  clean: util.types.toString,
});

const blocked = input({
  label: "Actions Blocked",
  comments:
    "Specifies which transactions with the customer cannot be posted. " +
    "It can be empty, 'Ship', 'Invoice' or 'All'",
  type: "string",
  example: "Ship",
  placeholder: "Select blocked status",
  model: ["Ship", "Invoice", "All"].map((value) => ({ value, label: value })),
  required: false,
  clean: cleanStringInput,
});

const updateAddressLine1 = { ...addressLine1, required: false, clean: cleanStringInput };
const updateCity = { ...city, required: false, clean: cleanStringInput };
const updateState = { ...state, required: false, clean: cleanStringInput };
const updatePostalCode = { ...postalCode, required: false, clean: cleanStringInput };
const updateCountry = { ...country, required: false, clean: cleanStringInput };
const updateEmail = { ...email, required: false, clean: cleanStringInput };

const updateCustomerAddress = structuredObjectInput({
  label: "Address",
  required: false,
  comments: "Street, city, state, postal code, and country.",
  inputs: {
    addressLine1: updateAddressLine1,
    addressLine2,
    city: updateCity,
    state: updateState,
    postalCode: updatePostalCode,
    country: updateCountry,
  },
});

const updateCustomerContactInfo = structuredObjectInput({
  label: "Contact Information",
  required: false,
  comments: "Email, phone, and other contact channel details.",
  inputs: { email: updateEmail, phoneNumber, website },
});

const updateCustomerFields = {
  displayName: {
    ...displayName,
    required: false,
    clean: cleanStringInput,
  },
  customerType: {
    ...customerType,
    required: false,
    clean: cleanStringInput,
  },
  address: updateCustomerAddress,
  contactInfo: updateCustomerContactInfo,
  taxAreaId: {
    ...taxAreaId,
    required: false,
    clean: cleanStringInput,
  },
  taxRegistrationNumber: {
    ...taxRegistrationNumber,
    required: false,
    clean: cleanStringInput,
  },
  currencyId: {
    ...currencyId,
    required: false,
    clean: cleanStringInput,
  },
  currencyCode: {
    ...currencyCode,
    required: false,
    clean: cleanStringInput,
  },
  paymentTermsId: {
    ...paymentTermsId,
    required: false,
    clean: cleanStringInput,
  },
  shipmentMethodId: {
    ...shipmentMethodId,
    required: false,
    clean: cleanStringInput,
  },
  paymentMethodId: {
    ...paymentMethodId,
    required: false,
    clean: cleanStringInput,
  },
  blocked: {
    ...blocked,
    required: false,
    clean: cleanStringInput,
  },
};

export const listCustomersInputs = {
  connection: connectionInput,
  companyId,
  fetchAll,
  odataQueryParams,
};

export const getCustomerInputs = {
  connection: connectionInput,
  companyId,
  customerId,
};

export const createCustomerInputs = {
  connection: connectionInput,
  companyId: {
    ...companyId,
    comments: "The ID of the company to create the customer in.",
  },
  displayName,
  type: customerType,
  addressLine1,
  addressLine2,
  city,
  state,
  country,
  postalCode,
  phoneNumber,
  email,
  website,
  taxLiable,
  taxAreaId,
  taxRegistrationNumber,
  currencyId,
  currencyCode,
  paymentTermsId,
  shipmentMethodId,
  paymentMethodId,
  blocked,
};

export const updateCustomerInputs = {
  connection: connectionInput,

  companyId: {
    ...companyId,
    comments: "The ID of the company to which the customer belongs.",
  },
  customerId,
  ...updateCustomerFields,
  taxLiable: {
    ...taxLiable,
    required: false,
    clean: cleanBooleanInput,
    type: "string" as const,
    model: BOOLEAN_INPUT_MODEL,
  },
};

export const deleteCustomerInputs = {
  connection: connectionInput,
  companyId,
  customerId,
};
