import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { cleanNumber, cleanString } from "../utils";

export const connection = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The Cisco Catalyst Center connection to use.",
});

export const fetchAll = input({
  label: "Fetch All",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, automatically fetches all pages of results using pagination. When false, a single page is returned.",
  clean: util.types.toBool,
});

export const offset = input({
  label: "Offset",
  type: "string",
  required: false,
  comments:
    "The record to start from. Catalyst Center uses a one-based offset, so the first record is 1. Defaults to 1.",
  placeholder: "Enter starting offset",
  example: "1",
  clean: cleanNumber,
});

export const limit = input({
  label: "Limit",
  type: "string",
  required: false,
  comments:
    "The maximum number of records to return per page. Defaults to 500, which is the largest page most Catalyst Center list endpoints accept.",
  placeholder: "Enter page size",
  example: "500",
  clean: cleanNumber,
});

export const pagination = structuredObjectInput({
  label: "Pagination",
  comments: "Offset and page-size controls.",
  inputs: { offset, limit },
});

export const deviceId = input({
  label: "Device ID",
  type: "string",
  required: true,
  comments: "The UUID of the network device.",
  placeholder: "Enter device ID",
  example: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  clean: util.types.toString,
  dataSource: "selectNetworkDevice",
});

export const siteId = input({
  label: "Site ID",
  type: "string",
  required: true,
  comments: "The UUID of the site.",
  placeholder: "Enter site ID",
  example: "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b",
  clean: util.types.toString,
  dataSource: "selectSite",
});

export const startTime = input({
  label: "Start Time",
  type: "string",
  required: false,
  comments:
    "The start of the query window, as epoch milliseconds. Omit to use the Catalyst Center default window.",
  placeholder: "Enter start time in epoch milliseconds",
  example: "1735689600000",
  clean: cleanNumber,
});

export const endTime = input({
  label: "End Time",
  type: "string",
  required: false,
  comments:
    "The end of the query window, as epoch milliseconds. Omit to use the Catalyst Center default window.",
  placeholder: "Enter end time in epoch milliseconds",
  example: "1735776000000",
  clean: cleanNumber,
});

export const timestamp = input({
  label: "Timestamp",
  type: "string",
  required: false,
  comments:
    "The point in time to report on, as epoch milliseconds. Omit to report on the latest available data.",
  placeholder: "Enter timestamp in epoch milliseconds",
  example: "1735689600000",
  clean: cleanNumber,
});

export const sortBy = input({
  label: "Sort By",
  type: "string",
  required: false,
  comments: "The field name to sort the results on.",
  placeholder: "Enter field name",
  example: "hostname",
  clean: cleanString,
});

export const order = input({
  label: "Sort Order",
  type: "string",
  required: false,
  comments: "The direction to sort results in.",
  clean: cleanString,
  model: [
    { label: "Ascending", value: "asc" },
    { label: "Descending", value: "des" },
  ],
});
