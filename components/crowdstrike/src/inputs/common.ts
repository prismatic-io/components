import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { pageLimitClean, pageOffsetClean, toOptionalString } from "../utils";

export const connection = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The CrowdStrike Falcon connection to use.",
});

export const filter = input({
  label: "Filter",
  type: "string",
  required: false,
  comments:
    "A Falcon Query Language (FQL) expression limiting which records are returned. Omit to return everything the API client can see.",
  clean: toOptionalString,
  placeholder: "Enter an FQL filter expression",
  example: "platform_name:'Windows'+status:'normal'",
});

const limit = input({
  label: "Limit",
  type: "string",
  required: false,
  comments:
    "The maximum number of records to return per page. The API default applies when omitted, and each resource caps the page size at its own maximum.",
  clean: pageLimitClean,
  placeholder: "Enter a page size",
  example: "100",
});

const offset = input({
  label: "Offset",
  type: "string",
  required: false,
  comments:
    "The number of records to skip before returning results. Use with Limit to page through a result set.",
  clean: pageOffsetClean,
  placeholder: "Enter a record offset",
  example: "0",
});

const after = input({
  label: "After",
  type: "string",
  required: false,
  comments:
    "A pagination token returned in the previous response. Leave empty to start from the first page.",
  clean: toOptionalString,
  placeholder: "Enter the token from the previous page",
  example: "eyJvZmZzZXQiOjEwMH0",
});

export const sort = input({
  label: "Sort",
  type: "string",
  required: false,
  comments:
    "An FQL sort expression, written as a property name followed by an ordering direction.",
  clean: toOptionalString,
  placeholder: "Enter a sort expression",
  example: "last_seen.desc",
});

export const pipeSort = input({
  label: "Sort",
  type: "string",
  required: false,
  comments:
    "An FQL sort expression, written as a property name and an ordering direction separated by a pipe.",
  clean: toOptionalString,
  placeholder: "Enter a sort expression",
  example: "updated_timestamp|asc",
});

export const fetchAll = input({
  label: "Fetch All",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, automatically fetches all pages of results using pagination. Large Falcon tenants hold hundreds of thousands of records, so leave this off unless the filter is narrow.",
  clean: util.types.toBool,
});

export const pagination = structuredObjectInput({
  label: "Pagination",
  comments: "Page-size and offset controls for paging through results.",
  inputs: { limit, offset },
});

export const cursorPagination = structuredObjectInput({
  label: "Pagination",
  comments: "Cursor and page-size controls for paging through results.",
  inputs: { limit, after },
});

const offsetToken = input({
  label: "Offset",
  type: "string",
  required: false,
  comments:
    "The next value from the previous response's pagination metadata. Leave empty to start from the first page.",
  clean: toOptionalString,
  placeholder: "Enter the token from the previous page",
  example: "eyJvZmZzZXQiOjEwMH0",
});

export const offsetTokenPagination = structuredObjectInput({
  label: "Pagination",
  comments: "Cursor and page-size controls for paging through results.",
  inputs: { limit, offset: offsetToken },
});
