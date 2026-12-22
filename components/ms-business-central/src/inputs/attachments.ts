import { input, util } from "@prismatic-io/spectral";
import { ATTACHMENT_PARENT_TYPES } from "../constants";
import { companyId, connectionInput } from "./common";

const parentId = input({
  label: "Parent ID",
  example: "0a077d18-45e3-ea11-bb43-000d3a2feca1",
  placeholder: "Enter parent ID",
  comments: "The ID of the parent object that the attachment is associated with",
  type: "string",
  required: true,
  clean: util.types.toString,
});

const fileName = input({
  label: "File Name",
  example: "example.pdf",
  placeholder: "Enter file name",
  comments: "The name of the file",
  type: "string",
  required: true,
  clean: util.types.toString,
});

const parentType = input({
  label: "Parent Type",
  example: "Sales Invoice",
  placeholder: "Select parent type",
  comments: "The type of the parent object",
  type: "string",
  required: true,
  model: ATTACHMENT_PARENT_TYPES.map((type) => ({ label: type, value: type })),
  clean: util.types.toString,
});

const attachmentId = input({
  label: "Attachment ID",
  comments: "The ID of the attachment to update.",
  type: "string",
  required: true,
  placeholder: "Enter attachment ID",
  example: "25b8238e-f034-ef11-840b-002248241214",
  clean: util.types.toString,
});

const attachmentContent = input({
  label: "Attachment Content",
  comments: "The content of the attachment.",
  type: "string",
  placeholder: "File content from a previous step",
  example: "<binary data>",
  required: true,
  clean: util.types.toData,
});

export const createAttachmentInputs = {
  connection: connectionInput,
  companyId,
  parentId,
  fileName,
  parentType,
};

export const getAttachmentInputs = {
  connection: connectionInput,
  companyId,
  parentId,
  parentType,
};

export const updateAttachmentInputs = {
  connection: connectionInput,
  companyId,
  attachmentId,
  attachmentContent,
};

export const deleteAttachmentInputs = {
  connection: connectionInput,
  companyId,
  attachmentId: {
    ...attachmentId,
    comments: "The ID of the attachment to delete.",
  },
};
