import { trigger } from "@prismatic-io/spectral";
import { getShopifyGraphQlClient } from "../client";
import { MAX_LIMIT } from "../constants";
import { eventTopicWebhookGqlExamplePayload } from "../examplePayloads";
import { eventTopicWebhookGqlInputs } from "../inputs";
import { createWebhook, deleteWebhookById, listWebhooks, webhookPerformFn } from "../util";

export const eventTopicWebhookGql = trigger({
  display: {
    label: "Event Topic Subscription",
    description:
      "Receive event notifications from Shopify. Automatically creates and manages a webhook subscription for selected event topics when the instance is deployed, and removes the subscription when the instance is deleted.",
  },
  inputs: eventTopicWebhookGqlInputs,
  examplePayload: eventTopicWebhookGqlExamplePayload,
  synchronousResponseSupport: "invalid",
  scheduleSupport: "invalid",
  perform: webhookPerformFn,
  webhookLifecycleHandlers: {
    create: async (context, { shopifyConnection, webhookTopics }) => {
      if (webhookTopics.length === 0) {
        throw new Error("Webhook Topic must list at least one topic to subscribe to.");
      }
      const endpoint = context.webhookUrls[context.flow.name];
      const client = getShopifyGraphQlClient(shopifyConnection, undefined, false, context.logger);

      const { webhookSubscriptions } = await listWebhooks(
        client,
        true,
        MAX_LIMIT,
        false,
        [],
        undefined,
        endpoint,
      );
      const wanted = new Set<string>(webhookTopics);
      const existing = new Set<string>(webhookSubscriptions.map((webhook) => webhook.topic));
      const stale = webhookSubscriptions.filter((webhook) => !wanted.has(webhook.topic));
      const missing = [...wanted].filter((topic) => !existing.has(topic));

      await Promise.all(stale.map((webhook) => deleteWebhookById(client, webhook.id)));
      await Promise.all(
        missing.map((topic) =>
          createWebhook(client, {
            topic,
            webhookSubscription: {
              callbackUrl: endpoint,
              format: "JSON",
            },
          }),
        ),
      );
    },
    delete: async (context, { shopifyConnection }) => {
      const endpoint = context.webhookUrls[context.flow.name];
      const client = getShopifyGraphQlClient(shopifyConnection, undefined, false, context.logger);

      const { webhookSubscriptions } = await listWebhooks(
        client,
        true,
        MAX_LIMIT,
        false,
        [],
        undefined,
        endpoint,
      );
      const promises = webhookSubscriptions.map((webhook) => deleteWebhookById(client, webhook.id));
      await Promise.all(promises);
    },
  },
});
