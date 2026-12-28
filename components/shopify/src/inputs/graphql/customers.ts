import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { cleanArrayCodeInput, cleanOptionalValueListInput, cleanStringInput } from "../../util";
import {
  additionalFields,
  customerIdGql,
  getAlldata,
  optionalBoolean,
  pagination,
  shopifyConnection,
  tags,
  taxExempt,
} from "./common";

const firstName = input({
  label: "First Name",
  type: "string",
  required: true,
  example: "John",
  placeholder: "Enter first name",
  comments:
    "The customer's given name, shown on the customer record and in customer notifications.",
  clean: util.types.toString,
});

const lastName = input({
  label: "Last Name",
  type: "string",
  required: true,
  example: "Doe",
  placeholder: "Enter last name",
  comments:
    "The customer's family name, shown on the customer record and in customer notifications.",
  clean: util.types.toString,
});

const email = input({
  label: "Email",
  type: "string",
  required: true,
  example: "someone@example.com",
  placeholder: "Enter email address",
  comments: "The email address of the customer.",
  clean: util.types.toString,
});

const phone = input({
  label: "Phone",
  type: "string",
  required: false,
  example: "+18005555454",
  placeholder: "Enter phone number",
  comments: "The customer's phone number in E.164 format, such as +16135551111.",
  clean: cleanStringInput,
});

const addressListGql = input({
  label: "Address List",
  type: "code",
  language: "json",
  placeholder: "Enter address list JSON",
  comments: "Provide a JSON array containing address objects.",
  required: false,
  example: JSON.stringify([
    {
      address1: "123 Oak St",
      address2: "Suite 4",
      city: "Ottawa",
      company: "Acme Inc.",
      countryCode: "CA",
      firstName: "John",
      lastName: "Doe",
      phone: "+16135551111",
      provinceCode: "ON",
      zip: "K1P 1J1",
    },
  ]),
  clean: (value) => cleanArrayCodeInput(value, "Address List"),
});

const notes = input({
  label: "Notes",
  type: "string",
  required: false,
  example: "This is an example note.",
  placeholder: "Enter note",
  comments: "An internal note about the customer, visible to staff in the Shopify admin.",
  clean: cleanStringInput,
});

const metafields = input({
  label: "Metafields",
  type: "code",
  language: "json",
  placeholder: "Enter metafields JSON",
  comments: "Provide a JSON array containing metadata objects.",
  required: false,
  example: JSON.stringify([
    {
      key: "myKey",
      value: "myValue",
      type: "single_line_text_field",
      namespace: "global",
    },
  ]),
  clean: (value) => cleanArrayCodeInput(value, "Metafields"),
});

export const countCustomersInputs = {
  shopifyConnection,
};

export const createAccountActivationURLInputs = {
  shopifyConnection,
  customerIdGql,
};

export const createCustomerInputs = {
  shopifyConnection,
  firstName,
  lastName,
  email,
  addressListGql,
  phone,
  notes,
  tags,
  taxExempt,
  metafields,
  additionalFields,
};

const updateFirstName = input({
  ...firstName,
  required: false,
  clean: cleanStringInput,
});

const updateLastName = input({
  ...lastName,
  required: false,
  clean: cleanStringInput,
});

const updateEmail = input({
  ...email,
  required: false,
  clean: cleanStringInput,
});

const contactInfo = structuredObjectInput({
  label: "Name & Contact Information",
  required: false,
  comments: "First and last name, email, and phone.",
  inputs: {
    firstName: updateFirstName,
    lastName: updateLastName,
    email: updateEmail,
    phone,
  },
});

export const updateCustomerInputs = {
  shopifyConnection,
  customerIdGql,
  contactInfo,
  addressListGql,
  notes,
  tags: input({
    ...tags,
    comments:
      'Tags to apply to the customer. Each list item is one tag. Leave blank to keep the current tags; to remove every tag, set `{"tags": []}` in Additional Fields.',
    clean: cleanOptionalValueListInput,
  }),
  taxExempt: input({
    ...taxExempt,
    ...optionalBoolean,
    label: "Tax Exempt",
  }),
  metafields,
  additionalFields,
};

export const deleteCustomerInputs = {
  shopifyConnection,
  customerIdGql,
};

export const getCustomerInputs = {
  shopifyConnection,
  customerIdGql,
};

export const listCustomersInputs = {
  shopifyConnection,
  getAlldata,
  pagination,
};
