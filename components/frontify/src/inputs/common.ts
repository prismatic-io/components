import { input, util } from "@prismatic-io/spectral";

import { cleanStringInput } from "../utils/cleanStringInput";

export const connection = input({
  label: "Frontify Connection",
  type: "connection",
  required: true,
});

export const libraryId = input({
  label: "Library ID",
  type: "string",
  required: true,
  comments: "The unique identifier for the Library.",
  example: "eyJpZG...",
  placeholder: "Enter library ID",
  clean: util.types.toString,
  dataSource: "libraryDataSource",
});

export const projectId = input({
  label: "Workspace Project ID",
  type: "string",
  required: true,
  comments: "The unique identifier for the Workspace Project.",
  example: "eyJpZG...",
  placeholder: "Enter workspace project ID",
  clean: util.types.toString,
  dataSource: "workspaceProjectDatasource",
});

export const brandId = input({
  label: "Brand ID",
  type: "string",
  required: true,
  comments: "The unique identifier for the Brand.",
  example: "eyJpZG...",
  placeholder: "Enter brand ID",
  clean: util.types.toString,
  dataSource: "brandDataSource",
});

export const assetSearch = input({
  label: "Search Query",
  comments: "Limit the result set by the search term.",
  type: "string",
  required: false,
  example: "some search term",
  placeholder: "Enter search term",
  clean: cleanStringInput,
});

export const assetExternalId = input({
  label: "External ID",
  comments: "Limit the result set by the external ID of an Asset.",
  type: "string",
  required: false,
  example: "123456",
  placeholder: "Enter external ID",
  clean: cleanStringInput,
});

export const DEFAULT_PAGE_SIZE = 25;

export const page = input({
  label: "Page",
  type: "string",
  required: false,
  comments: "The page number to retrieve (starts at 1).",
  default: "1",
  example: "1",
  placeholder: "Enter page number",
  clean: util.types.toInt,
});

export const limit = input({
  label: "Page Size",
  type: "string",
  required: false,
  comments: "How many items to show per page.",
  default: DEFAULT_PAGE_SIZE.toString(),
  example: "25",
  placeholder: "Enter page size",
  clean: util.types.toInt,
});

export const fetchAll = input({
  label: "Fetch All",
  type: "boolean",
  required: false,
  comments:
    "When true, automatically fetches all pages of results using pagination. Page and Page Size are ignored.",
  clean: util.types.toBool,
});

export const paginationInputs = { fetchAll, page, limit };
