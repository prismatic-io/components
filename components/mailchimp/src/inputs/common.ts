import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { toOptionalNumber, toOptionalString } from "../utils/clean";

export const listId = input({
  label: "List ID",
  type: "string",
  required: true,
  placeholder: "Enter list ID",
  example: "57afe96172",
  comments:
    "The unique identifier for the audience list. Find this in the Mailchimp account under Audience > Settings > Audience name and defaults.",
  dataSource: "selectList",
  clean: util.types.toString,
});

export const storeId = input({
  label: "Store ID",
  type: "string",
  required: false,
  placeholder: "Enter store ID",
  example: "my_store_01",
  comments: "The unique identifier for the e-commerce store.",
  dataSource: "selectStore",
  clean: util.types.toString,
});

export const company = input({
  label: "Company",
  type: "string",
  required: false,
  placeholder: "Enter company name",
  example: "Acme Corporation",
  comments:
    "The organization name, such as the business that owns the list or the customer's employer.",
  clean: toOptionalString,
});

export const email = input({
  label: "Email",
  type: "string",
  required: true,
  placeholder: "Enter email address",
  example: "john.doe@example.com",
  comments: "The email address of the subscriber.",
  clean: util.types.toString,
});

export const address1 = input({
  label: "Address 1",
  type: "string",
  required: false,
  placeholder: "Enter address line 1",
  example: "123 Main Street",
  comments: "The first line of the street address.",
  clean: toOptionalString,
});

export const address2 = input({
  label: "Address 2",
  type: "string",
  required: false,
  placeholder: "Enter address line 2",
  example: "Apt 4B",
  comments: "The second line of the street address (apartment, suite, etc.).",
  clean: toOptionalString,
});

export const city = input({
  label: "City",
  type: "string",
  required: false,
  placeholder: "Enter city",
  example: "San Francisco",
  comments: "The city of the mailing address, such as San Francisco.",
  clean: toOptionalString,
});

export const postalCode = input({
  label: "Postal Code",
  type: "string",
  required: false,
  placeholder: "Enter postal code",
  example: "94105",
  comments: "The postal or ZIP code.",
  clean: toOptionalString,
});

export const country = input({
  label: "Country",
  type: "string",
  required: false,
  placeholder: "Enter country",
  example: "United States",
  comments:
    "The full country name of the mailing address, such as United States.",
  clean: toOptionalString,
});

export const orderId = input({
  label: "Order ID",
  type: "string",
  required: false,
  placeholder: "Enter order ID",
  example: "order_12345",
  comments: "The unique identifier for the order in the store.",
  dataSource: "selectOrder",
  clean: toOptionalString,
});

export const language = input({
  label: "Language",
  type: "string",
  required: true,
  placeholder: "Enter language",
  example: "en",
  comments:
    "The default language for this list's forms (use ISO 639-1 language code).",
  clean: util.types.toString,
});

export const count = input({
  label: "Result Count",
  type: "number",
  required: false,
  placeholder: "Enter number of results",
  example: "50",
  comments:
    "The maximum number of results to return per page (1-1000). Defaults to 10 if not specified.",
  clean: toOptionalNumber,
});

export const offset = input({
  label: "Offset",
  type: "number",
  required: false,
  placeholder: "Enter offset value",
  example: "10",
  comments:
    "The number of records to skip before returning results. Use with Count for pagination (e.g., offset 10 with count 50 returns records 11-60).",
  clean: toOptionalNumber,
});

export const fetchAll = input({
  label: "Fetch All",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, automatically fetches all pages of results. The Count and Offset inputs are ignored when this is enabled.",
  clean: util.types.toBool,
});

export const pagination = structuredObjectInput({
  label: "Pagination",
  required: false,
  comments: "Page and page-size controls.",
  inputs: {
    count,
    offset,
  },
});

export const connectionInput = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The Mailchimp connection to use.",
});
