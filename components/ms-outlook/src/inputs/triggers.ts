import { input, util } from "@prismatic-io/spectral";
import { cleanStringInput, lookBackDateClean } from "../util";
import {
  allowDuplicatesInput,
  changeTypesInput,
  connectionInput,
  expirationDateTimeInput,
  folderIdInput,
} from "./common";

const skipMessageFetchInput = input({
  label: "Skip Message Fetch",
  type: "boolean",
  required: false,
  default: "false",
  example: "false",
  comments:
    "When true, returns each notification without fetching the full message, so the trigger responds to Microsoft Graph faster and fewer notifications are retried. Notifications then carry no messageData; use the Raw Request action with GET /me/messages/{id} (/users/{userId}/messages/{id} with the client credentials connection) and the notification's resourceData.id to read the message in the same shape.",
  clean: util.types.toBool,
});

const notificationSecretInput = input({
  label: "Notification Secret",
  type: "password",
  required: false,
  example: "f3b5c1d2-7a8e-4b6f-9c0d-1e2f3a4b5c6d",
  placeholder: "Enter a secret value",
  comments:
    "A secret Microsoft Graph returns with every notification as clientState (up to 128 characters). When set, a notification carrying a different value is discarded and logged as a warning. Leave empty to subscribe without one. Takes effect on the next deploy.",
  clean: cleanStringInput,
});

export const webhookInputs = {};

export const webhookLifecycleInputs = {
  connection: connectionInput,
  expirationDateTime: expirationDateTimeInput,
  notificationSecret: notificationSecretInput,
  allowDuplicates: {
    ...allowDuplicatesInput,
    comments:
      "Has no effect on this trigger: each deploy replaces the flow's subscription with one built from the current inputs. Kept so existing integrations continue to work.",
  },
};

export const mailFolderWebhookInputs = {
  connection: connectionInput,
  changeTypes: changeTypesInput,
  folderId: {
    ...folderIdInput,
    comments:
      "The unique identifier of the mail folder to monitor for changes. Leave empty to monitor the entire mailbox.",
  },
  expirationDateTime: expirationDateTimeInput,
  notificationSecret: notificationSecretInput,
  allowDuplicates: {
    ...allowDuplicatesInput,
    comments:
      "Has no effect on this trigger: each deploy replaces the flow's subscription with one built from the current inputs. Kept so existing integrations continue to work.",
  },
  skipMessageFetch: skipMessageFetchInput,
};

const lookBackDate = input({
  label: "Look-back Date",
  placeholder: "Enter look-back date (YYYY-MM-DD)",
  type: "string",
  required: false,
  comments:
    "The date the initial sync starts from, in YYYY-MM-DD format. Cannot be a future date. Leave empty to start from the first recurrence with no backfill. When set, the initial sync seeds each message created or updated on or after this date once, ignoring the visibility filters.",
  example: "2026-01-01",
  clean: lookBackDateClean,
});

const pollFolderId = input({
  label: "Mail Folder ID",
  type: "string",
  required: false,
  example: "AAMkAGI2TGuLAAA=",
  comments:
    "The unique identifier of a mail folder to limit polling to (e.g., Inbox). Leave empty to poll all folders in the mailbox.",
  placeholder: "Select a folder",
  dataSource: "selectMailFolder",
  clean: cleanStringInput,
});

const showNewMessages = input({
  label: "Show New Messages",
  type: "boolean",
  required: false,
  default: "true",
  example: "true",
  comments: "When true, messages created since the last poll are included in the trigger output.",
  clean: util.types.toBool,
});

const showUpdatedMessages = input({
  label: "Show Updated Messages",
  type: "boolean",
  required: false,
  default: "true",
  example: "true",
  comments: "When true, messages updated since the last poll are included in the trigger output.",
  clean: util.types.toBool,
});

export const pollChangesInputs = {
  connection: connectionInput,
  lookBackDate,
  pollFolderId,
  showNewMessages,
  showUpdatedMessages,
};
