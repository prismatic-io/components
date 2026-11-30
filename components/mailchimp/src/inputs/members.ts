import { input, util } from "@prismatic-io/spectral";
import {
  toKeyValueObject,
  toOptionalString,
  toStringList,
} from "../utils/clean";
import {
  connectionInput,
  email,
  fetchAll,
  language,
  listId,
  pagination,
} from "./common";

const subscriberHash = input({
  label: "SubscriberHash",
  type: "string",
  required: true,
  placeholder: "Enter subscriber hash or email address",
  example: "b0a7d3c2f1e4a9b6c8d5e7f0a1b2c3d4",
  comments:
    "The MD5 hash of the lowercase version of the list member's email address (32-character hex string). This endpoint also accepts plain email addresses in place of the hash.",
  dataSource: "selectMember",
  clean: util.types.toString,
});

const status = input({
  label: "Status",
  type: "string",
  required: true,
  placeholder: "Enter status",
  example: "subscribed",
  comments: `The subscriber's current status. Possible values: "subscribed", "unsubscribed", "cleaned", "pending", or "transactional".`,
  clean: util.types.toString,
});

const emailType = input({
  label: "Email Type",
  type: "string",
  required: false,
  placeholder: "Enter email type",
  example: "html",
  comments: `The type of email format the member prefers: 'html' or 'text'.`,
  clean: toOptionalString,
});

const mergeFields = input({
  label: "Merge Fields",
  type: "string",
  collection: "keyvaluelist",
  required: false,
  comments: `Merge fields (audience fields) as key-value pairs where the key is the merge tag. See [Mailchimp's merge fields documentation](https://mailchimp.com/developer/marketing/concepts/audiences/merge-fields).`,
  example: '{"FNAME": "John", "LNAME": "Doe"}',
  placeholder: "Enter merge field values",
  clean: toKeyValueObject,
});

const interests = input({
  label: "Interests",
  type: "string",
  collection: "keyvaluelist",
  required: false,
  comments:
    "Interest categories as key-value pairs where the key is the interest ID and the value is true/false.",
  example: '{"a1b2c3d4e5": "true", "f6g7h8i9j0": "false"}',
  placeholder: "Enter interest ID and value pairs",
  clean: toKeyValueObject,
});

const vip = input({
  label: "VIP",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, marks the subscriber as a VIP member with priority status.",
  clean: util.types.toBool,
});

const tags = input({
  label: "Tags",
  type: "string",
  collection: "valuelist",
  required: false,
  comments: "Tags associated with the member. Provide a list of tag names.",
  example: '["VIP Customer", "Newsletter Subscriber"]',
  placeholder: "Enter tag names",
  clean: toStringList,
});

const skipMerged = input({
  label: "Skip Merge Fields",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, member data will be accepted without merge field values, even if the merge field is usually required.",
  clean: util.types.toBool,
});

const marketingPermissionsArray = input({
  label: "Marketing Permissions",
  type: "code",
  language: "json",
  required: false,
  comments:
    "The marketing permissions for the subscriber as an array of objects. Each object should contain 'marketing_permission_id' and 'enabled' fields.",
  example: JSON.stringify(
    [
      {
        marketing_permission_id: "exampleId",
        enabled: true,
      },
    ],
    null,
    2,
  ),
  clean: toOptionalString,
});

export const addMemberInputs = {
  listId,
  email,
  status,
  language: { ...language, required: false, clean: toOptionalString },
  emailType,
  mergeFields,
  tags,
  interests,
  vip,
  connection: connectionInput,
};

export const archiveMemberInputs = {
  listId,
  subscriberHash,
  connection: connectionInput,
};

export const deleteMemberInputs = {
  listId,
  subscriberHash,
  connection: connectionInput,
};

export const getMemberInputs = {
  listId,
  subscriberHash,
  connection: connectionInput,
};

export const listMembersInputs = {
  listId,
  fetchAll,
  pagination,
  connection: connectionInput,
};

export const updateMemberInputs = {
  listId,
  subscriberHash,
  email: { ...email, required: false, clean: toOptionalString },
  language: { ...language, required: false, clean: toOptionalString },
  status: { ...status, required: false, clean: toOptionalString },
  emailType,
  mergeFields,
  interests,
  vip,
  marketingPermissionsArray,
  skipMerged,
  connection: connectionInput,
};
