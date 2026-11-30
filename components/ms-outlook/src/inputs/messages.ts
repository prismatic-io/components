import { input, util } from "@prismatic-io/spectral";
import {
  cleanAttachments,
  cleanFunctionForBccAndCcInputs,
  cleanRequiredRecipients,
  cleanStringInput,
  toBodyContentType,
} from "../util";
import { ATTACHMENTS_DATA_INPUT_EXAMPLE } from "../constants";
import {
  connectionInput,
  fetchAllInput,
  filterInput,
  folderIdInput,
  messageIdInput,
  pagination,
  searchInput,
} from "./common";

const dynamicAttachments = input({
  label: "Dynamic Attachments",
  type: "data",
  required: false,
  comments: `An array of objects with "key" and "value" properties, where "key" is the file name and "value" is the binary file data. Typically used as a reference from a previous step.`,
  placeholder: "Output data from previous step",
  example: JSON.stringify(ATTACHMENTS_DATA_INPUT_EXAMPLE, null, 2),
  clean: (value: unknown) => cleanAttachments(value, "Dynamic Attachments"),
});

const attachments = input({
  label: "Attachments",
  type: "string",
  required: false,
  collection: "keyvaluelist",
  comments:
    "The file attachments as key-value pairs. Specify the file name as the key (e.g., my-file.pdf) and the file data as the value.",
  example: JSON.stringify({ "my-file.pdf": "<file data from a previous step>" }, null, 2),
  placeholder: "Enter file attachments",
  clean: (value: unknown) => cleanAttachments(value, "Attachments"),
});

const sendToInput = input({
  label: "To",
  type: "string",
  required: true,
  collection: "valuelist",
  clean: cleanRequiredRecipients,
  comments:
    "The recipient email addresses. Multiple addresses can be specified as a comma-separated list.",
  example: '["john.doe@example.com", "jane.smith@example.com"]',
  placeholder: "Enter recipient email addresses",
});

const sendCcInput = input({
  label: "CC",
  type: "string",
  required: false,
  collection: "valuelist",
  clean: cleanFunctionForBccAndCcInputs,
  comments:
    "The carbon copy email addresses. Multiple addresses can be specified as a comma-separated list.",
  example: '["cc.recipient@example.com"]',
  placeholder: "Enter CC email addresses",
});

const sendBccInput = input({
  label: "BCC",
  type: "string",
  required: false,
  collection: "valuelist",
  clean: cleanFunctionForBccAndCcInputs,
  comments:
    "The blind carbon copy email addresses. Multiple addresses can be specified as a comma-separated list.",
  example: '["bcc.recipient@example.com"]',
  placeholder: "Enter BCC email addresses",
});

const sendSubjectInput = input({
  label: "Subject",
  type: "string",
  required: true,
  clean: util.types.toString,
  comments: "The subject line recipients see in their inbox and at the top of the message.",
  example: "Quarterly Report",
  placeholder: "Enter message subject",
});

const sendBodyInput = input({
  label: "Message Body",
  type: "string",
  required: false,
  clean: cleanStringInput,
  comments: "The plain text or HTML body content of the email message.",
  example: "<p>Hello, this is the email body.</p>",
  placeholder: "Enter message body",
});

const sendBodyContentTypeInput = input({
  label: "Body Content Type",
  type: "string",
  required: true,
  default: "html",
  model: [
    { label: "HTML", value: "html" },
    { label: "Plain Text", value: "text" },
  ],
  comments: "Whether the Message Body is sent as HTML or plain text.",
  placeholder: "Select body content type",
  clean: toBodyContentType,
});

export const listMessagesInputs = {
  connection: connectionInput,
  fetchAll: fetchAllInput,
  pagination,
  folderId: folderIdInput,
  search: searchInput,
  filter: filterInput,
};

export const getMessageByIdInputs = {
  connection: connectionInput,
  messageId: messageIdInput,
};

export const deleteMessageInputs = {
  connection: connectionInput,
  messageId: messageIdInput,
};

export const sendMessageInputs = {
  connection: connectionInput,
  to: sendToInput,
  subject: sendSubjectInput,
  bodyContentType: sendBodyContentTypeInput,
  cc: sendCcInput,
  bcc: sendBccInput,
  body: sendBodyInput,
  attachments,
  dynamicAttachments,
};
