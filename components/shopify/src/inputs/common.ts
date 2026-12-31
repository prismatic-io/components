import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import {
  DEFAULT_SHOPIFY_VERSION,
  GRAPHQL_EXAMPLE,
  LIST_CUSTOMERS_DATASOURCE_REFERENCE,
  LIST_ORDERS_DATASOURCE_REFERENCE,
  LIST_PRODUCTS_DATASOURCE_REFERENCE,
} from "../constants";
import {
  cleanCodeInput,
  cleanKeyValueListInput,
  cleanStringInput,
  cleanValueListInput,
} from "../util";
import shopifyEvents from "../webhook_events.json";

export const connectionInput = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The Shopify connection to use.",
});

export const returnHeaders = input({
  label: "Return Headers",
  type: "boolean",
  required: false,
  comments: "When true, response headers will be included in the output object.",
  clean: util.types.toBool,
});

export const apiVersion = input({
  label: "API Version",
  type: "string",
  required: true,
  default: DEFAULT_SHOPIFY_VERSION,
  placeholder: "Enter API version",
  comments:
    "Shopify versions its API. See [Shopify API release notes](https://shopify.dev/changelog/release-notes) for a list of available versions.",
  clean: util.types.toString,
});

export const getAlldata = input({
  label: "Fetch All",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, automatically fetches all pages of results instead of a single page. The API returns up to 250 records per page, and the Limit input is ignored.",
  clean: util.types.toBool,
});

export const limit = input({
  label: "Limit",
  type: "string",
  required: false,
  comments: "The maximum number of results to return per page. Maximum: 250.",
  example: "20",
  placeholder: "Enter limit",
  clean: cleanStringInput,
});

export const pageInfo = input({
  label: "Page Offset Token",
  type: "string",
  required: false,
  comments:
    "Cursor for pagination. Use the value from the previous response to retrieve the next page of results.",
  example:
    "eyJkaXJlY3Rpb24iOiJwcmV2IiwibGFzdF9pZCI6OTAyOTk2ODAwMzM1NCwibGFzdF92YWx1ZSI6IlRoZSBDb2xsZWN0aW9uIFNub3dib2FyZDogTGlxdWlkIn0",
  placeholder: "Enter page cursor",
  clean: cleanStringInput,
});

export const pagination = structuredObjectInput({
  label: "Pagination",
  required: false,
  comments: "Cursor and page-size controls for paging through results.",
  inputs: { limit, pageInfo },
});

export const customerId = input({
  label: "Customer",
  type: "string",
  required: true,
  example: "207119551",
  comments: "The unique ID of the customer.",
  placeholder: "Enter customer ID",
  clean: util.types.toString,
  dataSource: LIST_CUSTOMERS_DATASOURCE_REFERENCE,
});

export const productId = input({
  label: "Product ID",
  type: "string",
  required: true,
  example: "74020090",
  placeholder: "Enter product ID",
  comments: "The unique ID of the product.",
  clean: util.types.toString,
  dataSource: LIST_PRODUCTS_DATASOURCE_REFERENCE,
});

export const orderId = input({
  label: "Order ID",
  type: "string",
  required: true,
  example: "450789469",
  placeholder: "Enter order ID",
  comments: "The unique ID of the order.",
  clean: util.types.toString,
  dataSource: LIST_ORDERS_DATASOURCE_REFERENCE,
});

export const fieldValues = input({
  label: "Values",
  placeholder: "Enter key-value pairs",
  type: "string",
  collection: "keyvaluelist",
  required: false,
  comments:
    "Key-value pairs for creating or updating a record. Specify any property key and value.",
  clean: cleanKeyValueListInput,
});

export const tags = input({
  label: "Tags",
  type: "string",
  required: false,
  collection: "valuelist",
  example: "Style",
  placeholder: "Enter tag",
  comments: "Tags to apply to the record. Each list item is one tag.",
  clean: cleanValueListInput,
});

export const secretKey = input({
  label: "Secret Key",
  type: "password",
  required: true,
  comments: "The Shopify app's client secret, viewable from the Dev Dashboard.",
  placeholder: "Enter secret key",
  clean: util.types.toString,
});

export const webhookTopic = input({
  label: "Webhook Topic",
  type: "string",
  required: true,
  example: "products/create",
  placeholder: "Select webhook topic",
  model: shopifyEvents.map((topic) => ({
    label: topic.event_name,
    value: topic.event_name,
  })),
  comments:
    "The event topic for the webhook. See [Shopify webhook topics](https://shopify.dev/docs/api/webhooks/latest) for all available topics.",
  clean: util.types.toString,
});

const query = input({
  label: "Query or Mutation",
  type: "code",
  required: true,
  language: "graphql",
  comments:
    "GraphQL query or mutation. See Shopify's GraphQL API documentation for examples. Ex: { shop { name } }",
  example: GRAPHQL_EXAMPLE,
  placeholder: "Enter GraphQL query or mutation",
  clean: util.types.toString,
});

const variables = input({
  label: "Variables",
  type: "string",
  required: false,
  collection: "keyvaluelist",
  comments: "Variables to pass to the query or mutation.",
  example: "key1: value1, key2: value2",
  placeholder: "Enter query variables",
  clean: cleanKeyValueListInput,
});

const variablesObject = input({
  label: "Variables Object",
  type: "code",
  comments: "Variables to pass to the query or mutation.",
  example: JSON.stringify({ key1: "value1", key2: "value2" }, null, 2),
  placeholder: "Enter variables JSON object",
  language: "json",
  required: false,
  clean: cleanCodeInput,
});

export const graphQlRawRequestInputs = {
  connection: connectionInput,
  apiVersion,
  query,
  variables,
  variablesObject,
};
