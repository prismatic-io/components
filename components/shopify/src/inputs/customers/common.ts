import { input, util } from "@prismatic-io/spectral";
import { cleanArrayCodeInput, cleanCodeInput, cleanStringInput } from "../../util";

export const firstName = input({
  label: "First Name",
  type: "string",
  required: true,
  example: "John",
  placeholder: "Enter first name",
  comments:
    "The customer's given name, shown on the customer record and in customer notifications.",
  clean: util.types.toString,
});

export const lastName = input({
  label: "Last Name",
  type: "string",
  required: true,
  example: "Doe",
  placeholder: "Enter last name",
  comments:
    "The customer's family name, shown on the customer record and in customer notifications.",
  clean: util.types.toString,
});

export const email = input({
  label: "Email",
  type: "string",
  required: true,
  example: "john.doe@example.com",
  placeholder: "Enter email address",
  comments: "The email address of the customer.",
  clean: util.types.toString,
});

export const phone = input({
  label: "Phone",
  type: "string",
  required: false,
  example: "+18005555454",
  placeholder: "Enter phone number",
  comments: "The phone number of the customer in E.164 format.",
  clean: cleanStringInput,
});

export const verifiedEmail = input({
  label: "Verified Email",
  type: "boolean",
  required: true,
  default: "false",
  comments: "When true, emails will be sent to the customer.",
  clean: util.types.toBool,
});

export const notes = input({
  label: "Notes",
  type: "string",
  required: false,
  example: "This is an example note.",
  placeholder: "Enter note",
  comments: "Additional notes about the customer.",
  clean: cleanStringInput,
});

export const taxExempt = input({
  label: "Tax Exempt",
  type: "boolean",
  required: false,
  comments: "When true, the customer is tax exempt.",
  clean: util.types.toBool,
});

export const currency = input({
  label: "Currency Format",
  type: "string",
  required: false,
  comments:
    "The three-letter ISO 4217 currency code (e.g. USD, EUR) for the customer's transactions.",
  placeholder: "Enter currency code",
  example: "USD",
  clean: util.types.toString,
});

export const addressList = input({
  label: "Address List",
  type: "code",
  language: "json",
  placeholder: "Enter address list JSON",
  comments:
    "A JSON array of address objects for the customer. Each object should include fields like address1, city, province, country, and zip.",
  required: true,
  example: JSON.stringify(
    [
      {
        first_name: "Mother",
        last_name: "Lastnameson",
        company: null,
        address1: "123 Oak St",
        address2: null,
        city: "Ottawa",
        province: "Ontario",
        country: "Canada",
        zip: "123 ABC",
        phone: "555-1212",
        name: "Mother Lastnameson",
        province_code: "ON",
        country_code: "CA",
        country_name: "Canada",
      },
    ],
    null,
    2,
  ),
  clean: cleanCodeInput,
});

export const metafields = input({
  label: "Metafields",
  type: "code",
  language: "json",
  comments: "JSON array containing metadata objects.",
  required: false,
  placeholder: "Enter metafields array",
  example: JSON.stringify(
    [
      {
        key: "myKey",
        value: "myValue",
        type: "single_line_text_field",
        namespace: "global",
      },
    ],
    null,
    2,
  ),
  clean: (value) => cleanArrayCodeInput(value, "Metafields"),
});
