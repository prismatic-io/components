import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { BOOLEAN_INPUT_MODEL } from "../constants";
import { cleanBooleanInput, cleanNumberInput, cleanStringInput } from "../utils";
import { companyId, connectionInput, fetchAll, odataQueryParams } from "./common";

const number = input({
  label: "Number",
  example: "1896-S",
  comments: "The number of the item.",
  placeholder: "Enter item number",
  required: true,
  type: "string",
  clean: util.types.toString,
});

const itemDisplayName = input({
  label: "Display Name",
  example: "ATHENS Desk",
  comments: "The display name of the item.",
  placeholder: "Enter display name",
  required: true,
  type: "string",
  clean: util.types.toString,
});

const itemId = input({
  label: "Item Id",
  comments: "The id of the item.",
  example: "e21a6a90-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter item ID",
  required: true,
  type: "string",
  dataSource: "listItems",
  clean: util.types.toString,
});

const itemType = input({
  label: "Type",
  comments: "The type of the item.",
  example: "Inventory",
  placeholder: "Select item type",
  model: ["Inventory", "Non-Inventory", "Service"].map((value) => ({
    value,
    label: value,
  })),
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const itemCategoryId = input({
  label: "Item Category Id",
  comments: "The id of the item category in the item.",
  example: "e21a6a90-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter item category ID",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const itemCategoryCode = input({
  label: "Item Category Code",
  comments: "The code of the item category in the item.",
  example: "TABLE",
  placeholder: "Enter item category code",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const itemIsBlocked = input({
  label: "Blocked",
  comments: "When true, entries cannot be posted to the item.",
  required: false,
  default: "false",
  model: BOOLEAN_INPUT_MODEL,
  type: "string",
  clean: cleanBooleanInput,
});

const gtin = input({
  label: "Global Trade Item Number",
  comments: "The Global Trade Item Number (GTIN) of the item.",
  example: "1234567890123",
  placeholder: "Enter GTIN",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const unitPrice = input({
  label: "Unit Price",
  comments: "The unit price of the item.",
  example: "1000.8",
  placeholder: "Enter unit price",
  required: false,
  type: "string",
  clean: cleanNumberInput,
});

const priceIncludesTax = input({
  label: "Price Includes Tax",
  comments: "When true, the unit price includes tax.",
  default: "false",
  model: BOOLEAN_INPUT_MODEL,
  required: false,
  type: "string",
  clean: cleanBooleanInput,
});

const unitCost = input({
  label: "Unit Cost",
  comments: "The unit cost of the item.",
  example: "780.7",
  placeholder: "Enter unit cost",
  required: false,
  type: "string",
  clean: cleanNumberInput,
});

const pricing = structuredObjectInput({
  label: "Pricing",
  required: false,
  comments: "Unit price, unit cost, and whether the price includes tax.",
  inputs: { unitPrice, unitCost, priceIncludesTax },
});

const taxGroupId = input({
  label: "Tax Group Id",
  comments: "The id of the tax group in the item.",
  example: "9f196a90-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter tax group ID",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const taxGroupCode = input({
  label: "Tax Group Code",
  comments: "The code of the tax group in the item.",
  example: "FURNITURE",
  placeholder: "Enter tax group code",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const baseUnitOfMeasureId = input({
  label: "Base Unit Of Measure Id",
  comments: "Specifies the ID of the unit of measure.",
  example: "5ca6738a-44e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter base unit of measure ID",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const baseUnitOfMeasureCode = input({
  label: "Base Unit Of Measure Code",
  comments: "The item's base unit of measure code.",
  example: "PCS",
  placeholder: "Enter base unit of measure code",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

export const listItemsInputs = {
  connection: connectionInput,
  companyId,
  fetchAll,
  odataQueryParams,
};

export const getItemInputs = {
  connection: connectionInput,
  companyId,
  itemId,
};

export const createItemInputs = {
  connection: connectionInput,
  companyId,
  number,
  displayName: itemDisplayName,
};

export const updateItemInputs = {
  connection: connectionInput,
  companyId,
  itemId,
  displayName: {
    ...itemDisplayName,
    required: false,
    clean: cleanStringInput,
  },
  type: itemType,
  itemCategoryId,
  itemCategoryCode,
  blocked: itemIsBlocked,
  gtin,
  pricing,
  taxGroupId,
  taxGroupCode,
  baseUnitOfMeasureCode,
  baseUnitOfMeasureId,
};

export const deleteItemInputs = {
  connection: connectionInput,
  companyId,
  itemId,
};
