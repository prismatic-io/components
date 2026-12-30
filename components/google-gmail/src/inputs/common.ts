import { input, util } from "@prismatic-io/spectral";
import { cleanLabelIdsInput, cleanNumberInput, cleanOptionalString, cleanUserId } from "../util";

export const connectionInput = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The connection to use for Gmail authorization.",
});

export const userIdInput = input({
  label: "Gmail User ID",
  type: "string",
  required: false,
  placeholder: "Enter user ID or email",
  example: "me",
  default: "me",
  clean: cleanUserId,
  comments:
    "The user ID or email address to query. Use 'me' for the currently authenticated user (default).",
});

export const labelIdsInput = input({
  label: "Label ID",
  type: "string",
  collection: "valuelist",
  placeholder: "Select label IDs",
  comments:
    "Gmail labels to filter notifications. System labels (INBOX, SENT, DRAFT, etc.) correspond to pre-defined elements in the Gmail interface. Leave empty to watch every label.",
  example: '["INBOX", "IMPORTANT"]',
  dataSource: "selectLabel",
  required: false,
  clean: cleanLabelIdsInput,
});

export const fetchAll = input({
  label: "Fetch All",
  type: "boolean",
  required: false,
  comments: "When true, automatically fetches all pages of results using pagination.",
  default: "false",
  clean: util.types.toBool,
});

export const maxResults = input({
  label: "Max Results",
  type: "string",
  required: false,
  placeholder: "Enter maximum number of results",
  example: "100",
  comments: "The maximum number of results to return per page.",
  clean: cleanNumberInput,
});

export const pageToken = input({
  label: "Page Token",
  type: "string",
  placeholder: "Enter page token from previous response",
  clean: cleanOptionalString,
  required: false,
  comments: "Page token from the previous response when looping through paginated results.",
  example: "09876543210abcdefg",
});

export const query = input({
  label: "Query String",
  type: "string",
  placeholder: "Enter search query",
  clean: cleanOptionalString,
  required: false,
  comments:
    "Filter messages using Gmail search syntax. Supports the same query format as the Gmail search box.",
  example: "from:user@example.com is:unread after:2024/01/01",
});
