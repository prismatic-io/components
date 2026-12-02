import { input, util } from "@prismatic-io/spectral";
import { cleanStringInput } from "../utils";
import { connectionInput, resource } from "./common";

const showInstanceWebhooks = input({
  label: "Show Instance Webhooks",
  type: "boolean",
  required: false,
  comments: "When true, shows only subscriptions for this Instance's webhooks.",
  clean: util.types.toBool,
});

const notificationUrl = input({
  label: "Notification URL",
  type: "string",
  required: true,
  comments: "URL to send events of this Subscription to.",
  example: "https://hooks.example.com/trigger/abc123",
  placeholder: "Enter notification URL",
  clean: util.types.toString,
});

const subscriptionId = input({
  label: "Subscription ID",
  type: "string",
  required: true,
  comments: "Subscription ID to manage.",
  example: "7d577253-3ef0-4a0a-bb7f-8335c2596e70",
  placeholder: "Enter subscription ID",
  dataSource: "selectSubscription",
  clean: util.types.toString,
});

const allowDuplicates = input({
  label: "Allow Duplicates",
  type: "boolean",
  required: false,
  default: "false",
  comments: "When true, allows more than one webhook per endpoint.",
  clean: util.types.toBool,
});

const etag = input({
  label: "Etag",
  type: "string",
  required: true,
  comments:
    "The ETag of the subscription, returned as etag by List Subscriptions. Required to change or delete the subscription.",
  example: 'W/"JzEtNjM3NjQwMzUwMDAwMDAwMCc="',
  placeholder: "Enter etag value",
  clean: util.types.toString,
});

export const listSubscriptionsInputs = {
  connection: connectionInput,
  showInstanceWebhooks,
};

export const createEventSubscriptionInputs = {
  connection: connectionInput,
  notificationUrl,
  resource,
  allowDuplicates,
};

export const updateEventSubscriptionInputs = {
  connection: connectionInput,
  subscriptionId,
  etag,
  notificationUrl: {
    ...notificationUrl,
    required: false,
    clean: cleanStringInput,
  },
  resource: {
    ...resource,
    required: false,
    clean: cleanStringInput,
  },
};

export const deleteSubscriptionInputs = {
  connection: connectionInput,
  subscriptionId,
  etag,
};

export const deleteAllInstanceSubscriptionsInputs = {
  connection: connectionInput,
};
