import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { connection, driveId, fetchAll, folderId, siteId } from "./common";
import { SEARCH_MAX_PAGE_SIZE } from "../constants";
import { toOptionalNumber, toOptionalString } from "../util/clean";

const query = input({
  label: "Query",
  type: "string",
  required: true,
  example: "Invoices",
  placeholder: "Enter search query",
  comments: "The search query to find items by name.",
  clean: util.types.toString,
});

const itemPath = input({
  label: "Item Path",
  type: "string",
  required: true,
  example: "MyFolder/example.txt",
  placeholder: "Enter item path",
  comments: "The path to the file or folder, relative to the drive root.",
  clean: util.types.toString,
});

export const listItemsInputs = {
  connection,
  siteId: { ...siteId, required: false, clean: toOptionalString },
  driveId: {
    ...driveId,
    comments: "Provide the id of the drive to list the items in.",
  },
  folderId: {
    ...folderId,
    comments: "Provide the id of the folder to list the items in.",
    required: true,
  },
};

export const searchItemsInputs = {
  connection,
  siteId: {
    ...siteId,
    comments: "Provide the id of the site to search the items in.",
  },
  query: {
    ...query,
    comments: "Provide the query to search for items by name.",
  },
};

export const searchItemsByDriveInputs = searchItemsInputs;

export const checkItemExistsInputs = {
  connection,
  siteId: {
    ...siteId,
    comments: "Provide the id of the site to check the item in.",
  },
  driveId: {
    ...driveId,
    comments: "Provide the id of the drive to check the item in.",
  },
  itemPath: {
    ...itemPath,
    comments: "Provide the path to the file or folder, relative to the drive root.",
  },
};

const from = input({
  label: "From",
  type: "string",
  required: false,
  example: "0",
  placeholder: "Enter the zero-based index of the first result",
  comments:
    "The zero-based index of the first result to return. With Fetch All, the search starts here.",
  clean: toOptionalNumber,
});

const size = input({
  label: "Size",
  type: "string",
  required: false,
  example: "25",
  placeholder: "Enter the number of results per page",
  comments: `The number of results to return per page, up to ${SEARCH_MAX_PAGE_SIZE}. Leave empty for the Microsoft default of 25 (${SEARCH_MAX_PAGE_SIZE} with Fetch All).`,
  clean: toOptionalNumber,
});

const searchPagination = structuredObjectInput({
  label: "Pagination",
  required: false,
  comments: "Page-size and offset controls for paging through results.",
  inputs: { size, from },
});

const region = input({
  label: "Region",
  type: "string",
  required: false,
  example: "NAM",
  placeholder: "Enter the data region",
  comments:
    "The geographic region of the data to search, such as NAM, EUR or APC. Required when the connection uses application permissions (client credentials or certificate); Microsoft rejects the request without it. Not needed for delegated connections.",
  clean: toOptionalString,
});

export const searchFilesMicrosoftSearchInputs = {
  connection,
  query: {
    ...query,
    example: "quarterly report",
    comments: "The KQL query string to search with. Matches file names and file content.",
  },
  fetchAll,
  pagination: searchPagination,
  siteId: {
    ...siteId,
    required: false,
    comments:
      "Provide the id of the site to limit the search to. Leave empty to search everything the connected user can access: with a delegated connection, that also includes the user's personal OneDrive items.",
    clean: toOptionalString,
  },
  region,
};
