import nock from "nock";
import { listWebhooksExamplePayload } from "../examplePayloads";
import {
  API_HOST,
  apiKeyConnection,
  createLifecycleContext,
} from "../testHelpers";
import { listEventsWebhook } from "./listEventsWebhook";

const FLOW_NAME = "List Events";
const WEBHOOK_URL = "https://hooks.example.com/trigger/list-events";
const LIST_ID = "a1b2c3d4e5";
const WEBHOOKS_PATH = `/3.0/lists/${LIST_ID}/webhooks`;

const [registered, other] = listWebhooksExamplePayload.data;
const existing = { ...registered, url: WEBHOOK_URL };

const lifecycle = () => {
  const handlers = listEventsWebhook.webhookLifecycleHandlers;
  if (!handlers) {
    throw new Error("listEventsWebhook has no webhook lifecycle handlers");
  }
  return handlers;
};

const params = (
  webhookEvents = existing.events,
  webhookSources = existing.sources,
) => ({
  connection: apiKeyConnection,
  listId: LIST_ID,
  webhookEvents,
  webhookSources,
});

describe("listEventsWebhook webhook lifecycle", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  describe("create", () => {
    test("creates the webhook when none exists for the flow URL", async () => {
      const scope = nock(API_HOST)
        .get(WEBHOOKS_PATH)
        .reply(200, { webhooks: [other] })
        .post(WEBHOOKS_PATH, {
          url: WEBHOOK_URL,
          events: existing.events,
          sources: existing.sources,
        })
        .reply(200, existing);

      const context = await createLifecycleContext(FLOW_NAME, WEBHOOK_URL);
      await lifecycle().create(context, params());

      expect(scope.isDone()).toBe(true);
    });

    test("leaves an existing webhook with the same events and sources alone", async () => {
      const scope = nock(API_HOST)
        .get(WEBHOOKS_PATH)
        .reply(200, { webhooks: [other, existing] });

      const context = await createLifecycleContext(FLOW_NAME, WEBHOOK_URL);
      await lifecycle().create(context, params());

      expect(scope.isDone()).toBe(true);
    });

    test("updates an existing webhook whose events differ", async () => {
      const events = { ...existing.events, cleaned: true, campaign: true };
      const sources = { ...existing.sources, api: true };
      const scope = nock(API_HOST)
        .get(WEBHOOKS_PATH)
        .reply(200, { webhooks: [existing] })
        .patch(`${WEBHOOKS_PATH}/${existing.id}`, { events, sources })
        .reply(200, { ...existing, events, sources });

      const context = await createLifecycleContext(FLOW_NAME, WEBHOOK_URL);
      await lifecycle().create(context, params(events, sources));

      expect(scope.isDone()).toBe(true);
    });
  });

  describe("delete", () => {
    test("deletes the webhook registered for the flow URL", async () => {
      const scope = nock(API_HOST)
        .get(WEBHOOKS_PATH)
        .reply(200, { webhooks: [other, existing] })
        .delete(`${WEBHOOKS_PATH}/${existing.id}`)
        .reply(204);

      const context = await createLifecycleContext(FLOW_NAME, WEBHOOK_URL);
      await lifecycle().delete(context, params());

      expect(scope.isDone()).toBe(true);
    });

    test("does nothing when no webhook matches the flow URL", async () => {
      const scope = nock(API_HOST)
        .get(WEBHOOKS_PATH)
        .reply(200, { webhooks: [other] });

      const context = await createLifecycleContext(FLOW_NAME, WEBHOOK_URL);
      await lifecycle().delete(context, params());

      expect(scope.isDone()).toBe(true);
    });
  });
});
