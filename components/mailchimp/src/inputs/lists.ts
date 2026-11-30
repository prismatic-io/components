import { input, util } from "@prismatic-io/spectral";
import { toOptionalString } from "../utils/clean";
import {
  address1,
  address2,
  city,
  company,
  connectionInput,
  country,
  fetchAll,
  language,
  listId,
  pagination,
  postalCode,
} from "./common";

const state = input({
  label: "State",
  type: "string",
  required: false,
  placeholder: "Enter state",
  example: "CA",
  comments: "The state or region code.",
  clean: toOptionalString,
});

const name = input({
  label: "Name",
  type: "string",
  required: true,
  placeholder: "Enter list name",
  example: "Newsletter Subscribers",
  comments: "The name of the audience list.",
  clean: util.types.toString,
});

const phone = input({
  label: "Phone",
  type: "string",
  required: false,
  placeholder: "Enter phone number",
  example: "+1-555-123-4567",
  comments: "The phone number in E.164 format or local format.",
  clean: toOptionalString,
});

const subject = input({
  label: "Subject",
  type: "string",
  required: true,
  placeholder: "Enter email subject",
  example: "Your Monthly Newsletter",
  comments: "The subject line of the email.",
  clean: util.types.toString,
});

const fromName = input({
  label: "From Name",
  type: "string",
  required: true,
  placeholder: "Enter from name",
  example: "John Doe",
  comments:
    "The default 'from' name displayed for campaigns sent to this list.",
  clean: util.types.toString,
});

const emailTypeOption = input({
  label: "Email Type Option",
  type: "boolean",
  required: true,
  comments:
    "When true, the list supports multiple email formats and subscribers can choose between HTML or plain-text emails. When false, subscribers will receive HTML emails with a plain-text alternative backup.",
  clean: util.types.toBool,
});

const fromEmail = input({
  label: "From Email",
  type: "string",
  required: true,
  placeholder: "Enter from email address",
  example: "john.doe@example.com",
  comments: "The default 'from' email address for campaigns sent to this list.",
  clean: util.types.toString,
});

const marketingPermissions = input({
  label: "Marketing Permissions",
  type: "boolean",
  required: true,
  default: "false",
  comments:
    "When true, the list has marketing permissions (e.g., GDPR) enabled.",
  clean: util.types.toBool,
});

const permissionReminder = input({
  label: "Permission reminder",
  type: "string",
  required: true,
  placeholder: "Enter permission reminder",
  example:
    "You're receiving this email because you signed up for our newsletter.",
  comments:
    "The permission reminder text explaining why subscribers are receiving emails.",
  clean: util.types.toString,
});

export const addListInputs = {
  name,
  permissionReminder,
  emailTypeOption,
  fromName,
  fromEmail,
  subject,
  language,
  company: { ...company, required: false, clean: util.types.toString },
  address1: { ...address1, required: true, clean: util.types.toString },
  address2,
  city: { ...city, required: true, clean: util.types.toString },
  state,
  postalCode,
  country: { ...country, required: true, clean: util.types.toString },
  phone,
  marketingPermissions: { ...marketingPermissions, required: false },
  connection: connectionInput,
};

export const deleteListInputs = {
  listId,
  connection: connectionInput,
};

export const getListInputs = {
  listId,
  connection: connectionInput,
};

export const getListsInfoInputs = {
  fetchAll,
  pagination,
  connection: connectionInput,
};

export const updateListInputs = {
  listId,
  name,
  permissionReminder,
  emailTypeOption,
  fromName,
  fromEmail,
  subject,
  language,
  company: { ...company, required: false, clean: util.types.toString },
  address1: { ...address1, required: true, clean: util.types.toString },
  address2,
  city: { ...city, required: true, clean: util.types.toString },
  state,
  postalCode,
  country: { ...country, required: true, clean: util.types.toString },
  phone,
  marketingPermissions: { ...marketingPermissions, required: false },
  connection: connectionInput,
};
