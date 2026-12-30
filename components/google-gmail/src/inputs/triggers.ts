import { input, util } from "@prismatic-io/spectral";
import { ID_CONSTRAINTS_TEXT } from "../constants";
import { cleanStringInput, lookBackDateClean } from "../util";
import { connectionInput, labelIdsInput, userIdInput } from "./common";

export const projectId = input({
  label: "Project ID",
  type: "string",
  clean: util.types.toString,
  comments: "The Google Cloud project ID containing the Pub/Sub resources.",
  required: true,
  example: "my-gcp-project-123456",
  placeholder: "Enter project ID",
});

export const subscriptionId = input({
  label: "Subscription ID",
  type: "string",
  clean: util.types.toString,
  comments: `The ID of the subscription to be created. ${ID_CONSTRAINTS_TEXT}`,
  required: true,
  example: "my-subscription-123456",
  placeholder: "Enter subscription ID",
});

export const topicId = input({
  label: "Topic ID",
  type: "string",
  clean: util.types.toString,
  comments: `The ID of the Pub/Sub topic to be created. ${ID_CONSTRAINTS_TEXT}`,
  required: true,
  example: "my-topic-123456",
  placeholder: "Enter topic ID",
});

const labelId = input({
  label: "Label ID",
  type: "string",
  required: false,
  placeholder: "Enter label ID",
  comments: "The label ID to filter history messages by.",
  example: "INBOX",
  dataSource: "selectLabel",
  clean: cleanStringInput,
});

const getMessageDetails = input({
  label: "Get Message Details",
  type: "boolean",
  required: false,
  comments:
    "When true, includes the message details in the response. This will increase response time.",
  default: "false",
  clean: util.types.toBool,
});

const lookBackDate = input({
  label: "Look-back Date",
  placeholder: "Enter look-back date (YYYY-MM-DD)",
  type: "string",
  required: false,
  comments:
    "The date the initial sync starts from, in YYYY-MM-DD format. Cannot be a future date. Leave empty to start from the first recurrence with no backfill. When set, the initial sync seeds each message received on or after this date once.",
  example: "2026-01-01",
  clean: lookBackDateClean,
});

export const pollChangesTriggerInputs = {
  connection: connectionInput,
  lookBackDate,
  userId: userIdInput,
  labelId,
  getMessageDetails,
};

export const managedPushNotificationEventsInputs = {
  connection: connectionInput,
  userId: userIdInput,
  projectId,
  topicId,
  subscriptionId,
  labelIds: labelIdsInput,
};

export const pushNotificationWebhookInputs = {};
