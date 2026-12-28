import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { cleanBoolean, cleanObject, cleanString } from "../util";
import {
  companyIdInput,
  connectionInput,
  contactNameInput,
  externalIdInput,
  fetchAll,
  idInput,
  order,
  pagination,
  startingAfterInput,
} from "./common";

const contactTagIdInput = input({
  label: "Tag ID",
  type: "string",
  required: true,
  clean: util.types.toString,
  comments: "The unique identifier for the tag.",
  placeholder: "Enter tag ID",
  dataSource: "selectTag",
});

const roleInput = input({
  label: "Role",
  type: "string",
  required: true,
  model: [
    { label: "User", value: "user" },
    { label: "Lead", value: "lead" },
  ],
  clean: util.types.toString,
  comments: "Whether the contact is a user (has signed up) or a lead.",
});

const emailInput = input({
  label: "Email",
  type: "string",
  required: true,
  clean: util.types.toString,
  comments: "The email address of the contact.",
  placeholder: "Enter email",
});

const phoneInput = input({
  label: "Phone",
  type: "string",
  required: false,
  clean: cleanString,
  comments: "The contact's phone number, including the country code.",
  placeholder: "Enter phone",
});

const avatarInput = input({
  label: "Avatar URL",
  type: "string",
  required: false,
  clean: cleanString,
  comments: "An image URL containing the avatar of a contact",
  placeholder: "Enter avatar URL",
});

const signedUpAtInput = input({
  label: "Signed Up At",
  type: "string",
  required: false,
  clean: cleanString,
  comments:
    "The time the contact signed up. Format: Unix timestamp in seconds.",
  placeholder: "Enter signed up at",
});

const lastSeenAtInput = input({
  label: "Last Seen At",
  type: "string",
  required: false,
  clean: cleanString,
  comments:
    "The time the contact was last seen. Format: Unix timestamp in seconds.",
  placeholder: "Enter last seen at",
});

const unsubscribedFromEmailsInput = input({
  label: "Unsubscribed From Emails",
  type: "boolean",
  required: false,
  clean: cleanBoolean,
  comments: "When true, the contact is unsubscribed from emails.",
});

const jsonQuery = input({
  label: "JSON Query",
  required: false,
  type: "code",
  language: "json",
  clean: cleanObject,
  comments:
    "A custom Intercom search query in JSON. When set, replaces the query built from Role, Name and Email.",
  placeholder: "Enter JSON query",
});

const additionalFields = structuredObjectInput({
  label: "Additional Fields",
  comments:
    "Additional optional fields: includes Avatar URL, Signed Up At, Last Seen At, and Unsubscribed From Emails.",
  inputs: {
    avatar: avatarInput,
    signed_up_at: signedUpAtInput,
    last_seen_at: lastSeenAtInput,
    unsubscribed_from_emails: unsubscribedFromEmailsInput,
  },
});

export const archiveContactInputs = {
  connection: connectionInput,
  id: {
    ...idInput,
    required: true,
    clean: util.types.toString,
    label: "Contact ID",
    dataSource: "selectContact",
  },
};

export const attachCompanyInputs = {
  connection: connectionInput,
  id: {
    ...idInput,
    required: true,
    clean: util.types.toString,
    label: "Contact ID",
    dataSource: "selectContact",
  },
  companyId: companyIdInput,
};

export const attachTagInputs = {
  connection: connectionInput,
  id: {
    ...idInput,
    required: true,
    clean: util.types.toString,
    label: "Contact ID",
    dataSource: "selectContact",
  },
  tagId: contactTagIdInput,
};

export const createContactInputs = {
  connection: connectionInput,
  role: roleInput,
  email: emailInput,
  external_id: externalIdInput,
  phone: phoneInput,
  name: contactNameInput,
  additionalFields,
};

export const deleteContactInputs = {
  connection: connectionInput,
  id: {
    ...idInput,
    required: true,
    clean: util.types.toString,
    label: "Contact ID",
    dataSource: "selectContact",
  },
};

export const detachCompanyInputs = {
  connection: connectionInput,
  id: {
    ...idInput,
    required: true,
    clean: util.types.toString,
    label: "Contact ID",
    dataSource: "selectContact",
  },
  companyId: companyIdInput,
};

export const detachTagInputs = {
  connection: connectionInput,
  id: {
    ...idInput,
    required: true,
    clean: util.types.toString,
    label: "Contact ID",
    dataSource: "selectContact",
  },
  tagId: contactTagIdInput,
};

export const getContactInputs = {
  connection: connectionInput,
  id: {
    ...idInput,
    required: true,
    clean: util.types.toString,
    label: "Contact ID",
    dataSource: "selectContact",
  },
};

export const listContactsInputs = {
  connection: connectionInput,
  fetchAll,
  pagination,
  order,
};

export const searchContactsInputs = {
  connection: connectionInput,
  role: { ...roleInput, required: false, clean: cleanString },
  name: { ...contactNameInput, required: false },
  email: { ...emailInput, required: false, clean: cleanString },
  jsonQuery,
  startingAfter: startingAfterInput,
};

export const unarchiveContactInputs = {
  connection: connectionInput,
  id: {
    ...idInput,
    required: true,
    clean: util.types.toString,
    label: "Contact ID",
    dataSource: "selectContact",
  },
};

export const updateContactInputs = {
  connection: connectionInput,
  id: {
    ...idInput,
    required: true,
    clean: util.types.toString,
    label: "Contact ID",
    dataSource: "selectContact",
  },
  role: roleInput,
  email: emailInput,
  external_id: externalIdInput,
  phone: phoneInput,
  name: contactNameInput,
  additionalFields,
};
