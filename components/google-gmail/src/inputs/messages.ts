import { input, util } from "@prismatic-io/spectral";
import { ATTACHMENTS_DATA_INPUT_EXAMPLE } from "../constants";
import { cleanAttachmentsData, cleanEmailList, cleanStringInput, cleanStringList } from "../util";
import { connectionInput, fetchAll, maxResults, pageToken, query, userIdInput } from "./common";

const messageIdInput = input({
  label: "Message ID",
  type: "string",
  required: true,
  placeholder: "Enter message ID",
  clean: util.types.toString,
  example: "18c1e2a4b5f6g7h8",
  comments: "The unique identifier of the Gmail message.",
  dataSource: "selectMessage",
});

export const addMetadata = input({
  label: "Add Metadata",
  type: "boolean",
  required: false,
  comments:
    "When true, includes additional metadata for each message. This will increase response time.",
  default: "false",
  clean: util.types.toBool,
});

export const labelIds = input({
  label: "Labels",
  type: "string",
  collection: "valuelist",
  dataSource: "selectLabel",
  placeholder: "Select labels",
  comments:
    "The IDs of the labels a message must have to be returned. Leave empty to return messages with any label.",
  example: '["INBOX", "UNREAD"]',
  clean: cleanStringList,
});

export const from = input({
  label: "From",
  type: "string",
  required: false,
  comments:
    "The sender email address or alias. This is the email address that will appear in the From field.",
  placeholder: "Enter sender email address",
  example: "John Doe <john.doe@example.com>",
  clean: cleanStringInput,
});

const to = input({
  label: "To",
  type: "string",
  required: true,
  placeholder: "Enter recipient email addresses",
  example: '["recipient@example.com"]',
  comments: "Recipient email addresses.",
  clean: cleanEmailList,
  collection: "valuelist",
});

const cc = input({
  label: "CC",
  type: "string",
  required: false,
  placeholder: "Enter CC email addresses",
  example: '["cc@example.com"]',
  comments: "Email addresses to copy on the message. Leave empty to copy no one.",
  clean: cleanEmailList,
  collection: "valuelist",
});

const bcc = input({
  label: "BCC",
  type: "string",
  required: false,
  placeholder: "Enter BCC email addresses",
  example: '["bcc@example.com"]',
  comments: "Email addresses to blind copy on the message. Leave empty to blind copy no one.",
  clean: cleanEmailList,
  collection: "valuelist",
});

const subject = input({
  label: "Subject",
  type: "string",
  required: true,
  placeholder: "Enter email subject",
  example: "Meeting Reminder - Project Review",
  comments: "The subject line of the email.",
  clean: util.types.toString,
});

const text = input({
  label: "Plain Text Body",
  type: "text",
  placeholder: "Enter plain text email body",
  example: "Hello,\n\nThis is a reminder about our meeting tomorrow at 2 PM.\n\nBest regards",
  comments:
    "Plain text version of the email body. Used as fallback for email clients that do not support HTML.",
  clean: util.types.toString,
});

const html = input({
  label: "HTML Body",
  type: "text",
  placeholder: "Enter HTML email body",
  example:
    "<html><body><h1>Hello</h1><p>This is a reminder about our meeting tomorrow at 2 PM.</p></body></html>",
  comments: "HTML version of the email body. For email clients that support HTML.",
  clean: util.types.toString,
});

const attachments = input({
  label: "Attachments",
  type: "string",
  placeholder: "Enter attachments as key-value pairs",
  example: '{ "report.pdf": "<file data>", "chart.png": "<image data>" }',
  comments:
    "Email attachments as key-value pairs. The key is the file name (e.g., 'document.pdf') and the value is the file data.",
  collection: "keyvaluelist",
  clean: cleanAttachmentsData,
});

const dynamicAttachments = input({
  label: "Dynamic Attachments",
  type: "data",
  placeholder: "File data from previous step",
  comments: `An array of objects with 'key' and 'value' properties, where 'key' is the file name and 'value' is the binary file data. Typically used as a reference from a previous step. Ex. ${ATTACHMENTS_DATA_INPUT_EXAMPLE}`,
  example: ATTACHMENTS_DATA_INPUT_EXAMPLE,
  required: false,
  clean: cleanAttachmentsData,
});

const addLabels = input({
  label: "Labels to Add",
  type: "string",
  collection: "valuelist",
  placeholder: "Enter label IDs to add",
  example: '["INBOX", "IMPORTANT"]',
  comments:
    "The IDs of the labels to add to the message, such as INBOX or Label_123. Leave empty to add none.",
  clean: cleanStringList,
});

const removeLabels = input({
  label: "Labels to Remove",
  type: "string",
  collection: "valuelist",
  placeholder: "Enter label IDs to remove",
  example: '["SPAM", "UNREAD"]',
  comments:
    "The IDs of the labels to remove from the message, such as UNREAD or Label_123. Leave empty to remove none.",
  clean: cleanStringList,
});

export const getMessageByIdInputs = {
  connection: connectionInput,
  userId: userIdInput,
  messageId: messageIdInput,
};

export const listMessagesInputs = {
  connection: connectionInput,
  userId: userIdInput,
  pageToken,
  fetchAll,
  query,
  maxResults,
  labelIds,
  addMetadata,
};

export const sendMessageInputs = {
  connection: connectionInput,
  to,
  from,
  cc,
  bcc,
  subject,
  text,
  html,
  attachments,
  dynamicAttachments,
  userId: userIdInput,
};

export const trashMessageByIdInputs = {
  connection: connectionInput,
  userId: userIdInput,
  messageId: messageIdInput,
};

export const unTrashMessageByIdInputs = {
  connection: connectionInput,
  userId: userIdInput,
  messageId: messageIdInput,
};

export const updateLabelsInputs = {
  connection: connectionInput,
  userId: userIdInput,
  messageId: messageIdInput,
  addLabels,
  removeLabels,
};
