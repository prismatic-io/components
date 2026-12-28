import { input, util } from "@prismatic-io/spectral";
import { cleanStringInput } from "../../util";
import { getAlldata, pagination, shopifyConnection } from "./common";

const resource = input({
  label: "Resource",
  type: "string",
  required: true,
  example: "gid://shopify/Product/20995642",
  placeholder: "Enter resource ID",
  comments:
    "The global ID of the resource whose metafields are listed, such as a product, customer, or order.",
  clean: util.types.toString,
});

const key = input({
  label: "Key",
  type: "string",
  required: true,
  example: "myKey",
  placeholder: "Enter key",
  comments:
    "The identifier of the metafield within its namespace. 2–64 characters: letters, numbers, hyphens, and underscores.",
  clean: util.types.toString,
});

const value = input({
  label: "Value",
  type: "string",
  required: true,
  example: "myValue",
  placeholder: "Enter value",
  comments: "The data stored in the metafield, formatted to match the metafield type.",
  clean: util.types.toString,
});

const ownerId = input({
  label: "Owner ID",
  type: "string",
  required: true,
  example: "gid://shopify/Product/20995642",
  placeholder: "Enter owner ID",
  comments:
    "The global ID of the resource that owns the metafield, such as a product, customer, or order.",
  clean: util.types.toString,
});

const type = input({
  label: "Type",
  type: "string",
  required: false,
  model: [
    { label: "Boolean", value: "boolean" },
    { label: "Color", value: "color" },
    { label: "Date", value: "date" },
    { label: "Date Time", value: "date_time" },
    { label: "Dimension", value: "dimension" },
    { label: "ID", value: "id" },
    { label: "JSON", value: "json" },
    { label: "Link", value: "link" },
    { label: "Money", value: "money" },
    { label: "Multi Line Text Field", value: "multi_line_text_field" },
    { label: "Number Decimal", value: "number_decimal" },
    { label: "Number Integer", value: "number_integer" },
    { label: "Rating", value: "rating" },
    { label: "Rich Text Field", value: "rich_text_field" },
    { label: "Single Line Text Field", value: "single_line_text_field" },
    { label: "URL", value: "url" },
    { label: "Volume", value: "volume" },
    { label: "Weight", value: "weight" },
  ],
  example: "single_line_text_field",
  placeholder: "Select metafield type",
  comments:
    "Provide a type for the metafield. Required when there is no corresponding definition for the given namespace, key, and owner resource type.",
  clean: cleanStringInput,
});

const namespace = input({
  label: "Namespace",
  type: "string",
  required: false,
  example: "global",
  placeholder: "Enter namespace",
  comments:
    "The container that groups related metafields, used with Key to identify the metafield. When omitted, Shopify uses the app-reserved namespace.",
  clean: cleanStringInput,
});

export const listMetafieldsInputs = {
  shopifyConnection,
  resource,
  getAlldata,
  pagination,
};

export const setMetafieldInputs = {
  shopifyConnection,
  key,
  value,
  ownerId,
  type,
  namespace,
};

export const deleteMetafieldInputs = {
  shopifyConnection,
  key: input({
    ...key,
    comments: "Provide the key of the metafield to delete.",
  }),
  ownerId: input({
    ...ownerId,
    comments: "Provide the owner ID of the metafield to delete.",
  }),
  namespace: input({
    ...namespace,
    comments: "Provide the namespace of the metafield to delete.",
    required: true,
    clean: util.types.toString,
  }),
};
