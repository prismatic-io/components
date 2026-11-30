import { connectionInput, listId } from "./common";
import { webhookEvents, webhookSources } from "./webhooks";

export const listEventsWebhookInputs = {
  connection: connectionInput,
  listId,
  webhookEvents,
  webhookSources,
};

export const webhookInputs = {};
