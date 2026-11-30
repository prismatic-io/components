import { trigger } from "@prismatic-io/spectral";
import { listEventsWebhookInputs } from "../inputs";
import { webhookTriggerExamplePayload } from "../examplePayloads";
import {
  deleteWebhook,
  findWebhookByUrl,
  postWebhook,
  updateWebhook,
  webhookSettingsMatch,
} from "../utils/webhooks";

export const listEventsWebhook = trigger({
  display: {
    label: "List Events Webhook",
    description:
      "Receive list event notifications from Mailchimp. Automatically creates and manages a webhook subscription for selected event types when the instance is deployed, and removes the subscription when the instance is deleted.",
  },
  allowsBranching: false,
  inputs: listEventsWebhookInputs,
  synchronousResponseSupport: "invalid",
  scheduleSupport: "invalid",
  perform: async (_context, payload, _inputs) => {
    return Promise.resolve({ payload });
  },
  examplePayload: webhookTriggerExamplePayload,
  webhookLifecycleHandlers: {
    create: async (
      context,
      { connection, listId, webhookEvents, webhookSources },
    ) => {
      const debug = context.debug.enabled;
      const webhookUrl = context.webhookUrls[context.flow.name];

      const existingWebhook = await findWebhookByUrl(
        connection,
        listId,
        webhookUrl,
        debug,
      );

      if (!existingWebhook) {
        context.logger.info(
          `Creating webhook subscription for list ${listId}.`,
        );
        await postWebhook(
          connection,
          listId,
          webhookUrl,
          webhookEvents,
          webhookSources,
          debug,
        );
      } else if (
        webhookSettingsMatch(existingWebhook, webhookEvents, webhookSources)
      ) {
        context.logger.info(
          `Webhook already exists for list ${listId}, skipping creation.`,
        );
      } else {
        context.logger.info(
          `Updating the events and sources of the webhook for list ${listId}.`,
        );
        await updateWebhook(
          connection,
          listId,
          existingWebhook.id,
          undefined,
          webhookEvents,
          webhookSources,
          debug,
        );
      }
    },
    delete: async (context, { connection, listId }) => {
      const debug = context.debug.enabled;
      const webhookUrl = context.webhookUrls[context.flow.name];

      const existingWebhook = await findWebhookByUrl(
        connection,
        listId,
        webhookUrl,
        debug,
      );

      if (!existingWebhook) {
        context.logger.info(
          `No webhook found for list ${listId} with matching URL, skipping deletion.`,
        );
        return;
      }

      context.logger.info(`Deleting webhook subscription for list ${listId}.`);
      await deleteWebhook(connection, listId, existingWebhook.id, debug);
    },
  },
});
