import type { Connection } from "@prismatic-io/spectral";
import { createClient } from "../client";
import type { MailchimpWebhook, WebhookEvents, WebhookSources } from "../types";

export const listWebhooks = async (
  connection: Connection,
  listId: string,
  debug = false,
): Promise<MailchimpWebhook[]> => {
  const client = await createClient(connection, debug);
  const { data } = await client.get<{ webhooks: MailchimpWebhook[] }>(
    `/lists/${listId}/webhooks`,
  );
  return data.webhooks || [];
};

export const findWebhookByUrl = async (
  connection: Connection,
  listId: string,
  endpoint: string,
  debug = false,
): Promise<MailchimpWebhook | undefined> => {
  const webhooks = await listWebhooks(connection, listId, debug);
  return webhooks.find((webhook) => webhook.url === endpoint);
};

export const postWebhook = async (
  connection: Connection,
  listId: string,
  endpoint: string,
  events: WebhookEvents,
  sources: WebhookSources = { user: true, admin: true, api: true },
  debug = false,
): Promise<MailchimpWebhook> => {
  const client = await createClient(connection, debug);
  const { data } = await client.post<MailchimpWebhook>(
    `/lists/${listId}/webhooks`,
    {
      url: endpoint,
      events,
      sources,
    },
  );
  return data;
};

export const createWebhook = async (
  connection: Connection,
  listId: string,
  endpoint: string,
  events: WebhookEvents,
  sources: WebhookSources = { user: true, admin: true, api: true },
  debug = false,
): Promise<MailchimpWebhook> => {
  const existingWebhook = await findWebhookByUrl(
    connection,
    listId,
    endpoint,
    debug,
  );

  if (existingWebhook) {
    return existingWebhook;
  }

  return postWebhook(connection, listId, endpoint, events, sources, debug);
};

export const getWebhook = async (
  connection: Connection,
  listId: string,
  webhookId: string,
  debug = false,
): Promise<MailchimpWebhook> => {
  const client = await createClient(connection, debug);
  const { data } = await client.get<MailchimpWebhook>(
    `/lists/${listId}/webhooks/${webhookId}`,
  );
  return data;
};

export const updateWebhook = async (
  connection: Connection,
  listId: string,
  webhookId: string,
  endpoint: string | undefined,
  events: WebhookEvents,
  sources: WebhookSources = { user: true, admin: true, api: true },
  debug = false,
): Promise<MailchimpWebhook> => {
  const client = await createClient(connection, debug);
  const { data } = await client.patch<MailchimpWebhook>(
    `/lists/${listId}/webhooks/${webhookId}`,
    {
      ...(endpoint && { url: endpoint }),
      events,
      sources,
    },
  );
  return data;
};

export const deleteWebhook = async (
  connection: Connection,
  listId: string,
  webhookId: string,
  debug = false,
): Promise<void> => {
  const client = await createClient(connection, debug);
  await client.delete(`/lists/${listId}/webhooks/${webhookId}`);
};

export const webhookSettingsMatch = (
  webhook: MailchimpWebhook,
  events: WebhookEvents,
  sources: WebhookSources,
): boolean =>
  Object.entries(events).every(
    ([key, value]) => webhook.events?.[key as keyof WebhookEvents] === value,
  ) &&
  Object.entries(sources).every(
    ([key, value]) => webhook.sources?.[key as keyof WebhookSources] === value,
  );

export const toWebhookEvents = (values: unknown): WebhookEvents => {
  const events = (values || []) as string[];
  return {
    subscribe: events.includes("subscribe"),
    unsubscribe: events.includes("unsubscribe"),
    profile: events.includes("profile"),
    cleaned: events.includes("cleaned"),
    upemail: events.includes("upemail"),
    campaign: events.includes("campaign"),
  } as WebhookEvents;
};

export const toWebhookSources = (values: unknown): WebhookSources => {
  const sources = (values || []) as string[];
  return {
    user: sources.includes("user"),
    admin: sources.includes("admin"),
    api: sources.includes("api"),
  } as WebhookSources;
};
