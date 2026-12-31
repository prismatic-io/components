import { input, util } from "@prismatic-io/spectral";
import { WEBHOOK_EVENTS } from "../constants";
import { cleanString, getDocumentIds, jsonCheck, toStringArray } from "../util";

export const connection = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The DocuSign connection to use.",
});

export const fetchAll = input({
  label: "Fetch All",
  type: "boolean",
  clean: util.types.toBool,
  comments:
    "When true, automatically fetches all pages of results using startPosition/count pagination. Start Position and Count inputs are ignored when this is enabled.",
  required: false,
  default: "false",
});

export const jsonInput = input({
  label: "JSON Input",
  type: "code",
  language: "json",
  comments: "A JSON object containing the request body.",
  placeholder: "Enter request body as JSON",
  required: false,
  clean: jsonCheck,
});

export const accountId = input({
  label: "Account ID",
  type: "string",
  required: true,
  comments: "The external account number (int) or account ID GUID.",
  example: "23233123",
  placeholder: "Enter Account ID",
  clean: util.types.toString,
});

export const envelopeId = input({
  label: "Envelope ID",
  type: "string",
  required: true,
  comments: "The envelope's GUID.",
  example: "d6f6a764-1021-43df-b8db-06c5477dd28a",
  placeholder: "Enter Envelope ID",
  clean: util.types.toString,
});

export const recipientId = input({
  label: "Recipient ID",
  type: "string",
  required: false,
  comments:
    "Allows the sender to retrieve the documents as one of the recipients that they control. The documents_by_userid parameter must be set to false for this to work.",
  example: "3842784d-ef49-43e0-8c9c-714812a90ddd",
  placeholder: "Enter Recipient ID",
  clean: cleanString,
});

export const documentId = input({
  label: "Document ID",
  type: "string",
  required: true,
  comments: "The unique identifier for the document.",
  example: "1",
  placeholder: "Enter Document ID",
  clean: util.types.toString,
});

export const encrypt = input({
  label: "Encrypt",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, the PDF bytes returned in the response are encrypted for all key managers configured on the DocuSign account.",
  clean: util.types.toBool,
});

export const showChanges = input({
  label: "Show Changes",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, any changed fields in the returned PDF are highlighted in yellow and optional signatures or initials are outlined in red. The account must have the Highlight Data Changes feature enabled.",
  clean: util.types.toBool,
});

export const documentIds = input({
  label: "Document IDs",
  type: "string",
  collection: "valuelist",
  required: true,
  example: '["1", "2", "3"]',
  placeholder: "Enter document IDs",
  comments: "A list of document IDs to delete.",
  clean: getDocumentIds,
});

export const count = input({
  label: "Count",
  type: "string",
  required: false,
  comments: "The maximum number of results to return.",
  example: "10",
  placeholder: "Enter count",
  clean: util.types.toString,
});

export const include = input({
  label: "Include",
  type: "string",
  required: false,
  comments:
    "A comma-separated list of folder types to include in the response. Valid values are: envelope_folders, template_folders and shared_template_folders.",
  example: "envelope_folders",
  placeholder: "Enter folder types",
  clean: cleanString,
});

export const includeItems = input({
  label: "Include Items",
  type: "boolean",
  required: false,
  default: "false",
  comments: "When true, folder items are included in the response.",
  clean: util.types.toBool,
});

export const startPosition = input({
  label: "Start Position",
  type: "string",
  required: false,
  comments:
    "The zero-based index of the result from which to start returning results.",
  example: "0",
  placeholder: "Enter start position",
  clean: util.types.toString,
});

export const subFolderDepth = input({
  label: "Sub Folder Depth",
  type: "string",
  required: false,
  comments:
    "If missing or any value other than -1, the returned list contains only the top-level folders. A value of -1 returns the complete folder hierarchy.",
  example: "1",
  placeholder: "Enter subfolder depth",
  clean: cleanString,
});

export const userFilter = input({
  label: "User Filter",
  type: "string",
  required: false,
  comments:
    "Narrows down the resulting folder list by the following values: all, owned_by_me and shared_with_me.",
  example: "all",
  placeholder: "Enter user filter",
  clean: cleanString,
});

export const webhookEvents = input({
  label: "Webhook Event",
  type: "string",
  collection: "valuelist",
  model: WEBHOOK_EVENTS.map((event) => ({ label: event, value: event })),
  comments: "The list of event types to subscribe to.",
  placeholder: "Select webhook events",
  required: true,
  clean: toStringArray,
});

export const connectKey = input({
  label: "Connect Key",
  type: "string",
  required: true,
  comments:
    "This key is used to create the HMAC hash that DocuSign will send along with the message. See [setting up HMAC](https://developers.docusign.com/platform/webhooks/connect/setting-up-hmac/) for how to generate a key.",
  placeholder: "Enter Connect key",
  clean: util.types.toString,
});
