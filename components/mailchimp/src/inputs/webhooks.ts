import { input, util } from "@prismatic-io/spectral";
import { toWebhookEvents, toWebhookSources } from "../utils/webhooks";
import { WEBHOOK_EVENTS_MODEL, WEBHOOK_SOURCES_MODEL } from "../constants";
import { connectionInput, listId } from "./common";

const webhookUrl = input({
  label: "Webhook URL",
  type: "string",
  required: true,
  placeholder: "Enter webhook URL",
  example: "https://example.com/webhooks/mailchimp",
  comments:
    "The URL where the webhook will send requests, such as the URL of a flow's webhook trigger.",
  clean: util.types.toString,
});

export const webhookEvents = input({
  label: "Events",
  type: "string",
  model: WEBHOOK_EVENTS_MODEL,
  collection: "valuelist",
  required: true,
  comments:
    "Select the events that will trigger the webhook (e.g., subscribe, unsubscribe, profile update).",
  clean: toWebhookEvents,
});

const webhookId = input({
  label: "Webhook ID",
  type: "string",
  required: true,
  placeholder: "Enter webhook ID",
  example: "f4c8b5d2e3",
  comments:
    "The unique identifier for the webhook (10-character alphanumeric string).",
  dataSource: "selectWebhook",
  clean: util.types.toString,
});

export const webhookSources = input({
  label: "Sources",
  type: "string",
  model: WEBHOOK_SOURCES_MODEL,
  collection: "valuelist",
  required: true,
  comments:
    "Select the sources that should trigger the webhook. User: changes made by subscribers. Admin: changes made by account admins. API: changes made via the API.",
  clean: toWebhookSources,
});

export const listWebhooksInputs = {
  connection: connectionInput,
  listId,
};

export const getWebhookInputs = {
  connection: connectionInput,
  listId,
  webhookId,
};

export const addWebhookInputs = {
  connection: connectionInput,
  listId,
  webhookUrl,
  webhookEvents,
  webhookSources,
};

export const updateWebhookInputs = {
  connection: connectionInput,
  listId,
  webhookId,
  webhookUrl,
  webhookEvents,
  webhookSources,
};

export const deleteWebhookInputs = getWebhookInputs;
