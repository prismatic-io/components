import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { cleanString } from "../util";

export const connectionInput = input({
  label: "Connection",
  type: "connection",
  required: true,
});

export const idInput = input({
  label: "ID",
  type: "string",
  required: false,
  clean: cleanString,
  comments: "Unique identifier for the entity given by Intercom",
  placeholder: "Enter ID",
});

export const externalIdInput = input({
  label: "External ID",
  type: "string",
  required: false,
  clean: cleanString,
  comments: "Unique identifier for the entity from external systems",
  placeholder: "Enter external ID",
});

export const startingAfterInput = input({
  label: "Starting After Cursor",
  type: "string",
  required: false,
  clean: cleanString,
  comments:
    "The pagination cursor from a previous response's `pages.next.starting_after` value. Leave blank to start from the first page.",
  placeholder: "Enter starting after cursor",
});

export const page = input({
  label: "Page",
  type: "string",
  comments: "The page number of results to fetch, starting at 1.",
  required: false,
  example: "1",
  placeholder: "Enter page number",
  clean: cleanString,
});

export const perPage = input({
  label: "Per Page",
  type: "string",
  comments: "How many results to return per page. Default is 15. Max is 50.",
  required: false,
  example: "15",
  placeholder: "Enter results per page",
  clean: cleanString,
});

export const order = input({
  label: "Order",
  type: "string",
  comments: "The order to sort the results in. Default is 'desc'.",
  required: false,
  model: [
    {
      value: "asc",
      label: "Ascending",
    },
    {
      value: "desc",
      label: "Descending",
    },
  ],
  default: "desc",
  clean: cleanString,
});

export const companyId = input({
  label: "Company ID",
  type: "string",
  comments:
    "The unique identifier for the company, as set when the company was created.",
  example: "147",
  placeholder: "Enter company ID",
  required: false,
  dataSource: "selectCompany",
  clean: cleanString,
});

export const fetchAll = input({
  label: "Fetch All",
  type: "boolean",
  comments:
    "When true, automatically fetches all pages of results using pagination.",
  required: false,
  clean: util.types.toBool,
});

export const companyIdInput = input({
  label: "Company ID",
  type: "string",
  required: true,
  clean: util.types.toString,
  dataSource: "selectCompany",
  comments: "The unique identifier for the company.",
  placeholder: "Enter company ID",
});

export const contactNameInput = input({
  label: "Name",
  type: "string",
  required: false,
  clean: cleanString,
  comments: "Name of the contact",
  placeholder: "Enter name",
});

export const tagIdInput = input({
  label: "Tag ID",
  type: "string",
  required: true,
  dataSource: "selectTag",
  clean: util.types.toString,
  comments: "The unique identifier for the tag.",
  placeholder: "Enter tag ID",
});

export const pagination = structuredObjectInput({
  label: "Pagination",
  comments: "Page, page-size, and cursor controls for paging through results.",
  inputs: { page, perPage, startingAfter: startingAfterInput },
});
