import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import {
  addWebhookExamplePayload,
  deleteWebhookExamplePayload,
  getWebhookExamplePayload,
  listWebhooksExamplePayload,
  updateWebhookExamplePayload,
} from "../../examplePayloads";
import { API_HOST, apiKeyConnection } from "../../testHelpers";
import addWebhook from "./addWebhook";
import deleteWebhook from "./deleteWebhook";
import getWebhook from "./getWebhook";
import listWebhooks from "./listWebhooks";
import updateWebhook from "./updateWebhook";

const LIST_ID = "a1b2c3d4e5";
const WEBHOOKS_PATH = `/3.0/lists/${LIST_ID}/webhooks`;
const webhook = getWebhookExamplePayload.data;

describe("webhook actions", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("listWebhooks returns the webhooks array", async () => {
    const scope = nock(API_HOST)
      .get(WEBHOOKS_PATH)
      .reply(200, { webhooks: listWebhooksExamplePayload.data });

    const { result } = await invoke(listWebhooks, {
      connection: apiKeyConnection,
      listId: LIST_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(listWebhooksExamplePayload);
  });

  test("getWebhook returns the webhook", async () => {
    const scope = nock(API_HOST)
      .get(`${WEBHOOKS_PATH}/${webhook.id}`)
      .reply(200, webhook);

    const { result } = await invoke(getWebhook, {
      connection: apiKeyConnection,
      listId: LIST_ID,
      webhookId: webhook.id,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(getWebhookExamplePayload);
  });

  test("getWebhook surfaces a 404", async () => {
    const scope = nock(API_HOST).get(`${WEBHOOKS_PATH}/missing`).reply(404, {
      title: "Resource Not Found",
      status: 404,
      detail: "The requested resource could not be found.",
    });

    await expect(
      invoke(getWebhook, {
        connection: apiKeyConnection,
        listId: LIST_ID,
        webhookId: "missing",
      }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });

  test("addWebhook posts the webhook when the URL is not registered", async () => {
    const scope = nock(API_HOST)
      .get(WEBHOOKS_PATH)
      .reply(200, { webhooks: [] })
      .post(WEBHOOKS_PATH, {
        url: webhook.url,
        events: webhook.events,
        sources: webhook.sources,
      })
      .reply(200, addWebhookExamplePayload.data);

    const { result } = await invoke(addWebhook, {
      connection: apiKeyConnection,
      listId: LIST_ID,
      webhookUrl: webhook.url,
      webhookEvents: webhook.events,
      webhookSources: webhook.sources,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(addWebhookExamplePayload);
  });

  test("updateWebhook leaves the url out when it is unchanged", async () => {
    const updated = updateWebhookExamplePayload.data;
    const scope = nock(API_HOST)
      .get(`${WEBHOOKS_PATH}/${updated.id}`)
      .reply(200, updated)
      .patch(`${WEBHOOKS_PATH}/${updated.id}`, {
        events: updated.events,
        sources: updated.sources,
      })
      .reply(200, updated);

    const { result } = await invoke(updateWebhook, {
      connection: apiKeyConnection,
      listId: LIST_ID,
      webhookId: updated.id,
      webhookUrl: updated.url,
      webhookEvents: updated.events,
      webhookSources: updated.sources,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(updateWebhookExamplePayload);
  });

  test("updateWebhook sends the url when it changes", async () => {
    const updated = updateWebhookExamplePayload.data;
    const newUrl = "https://hooks.example.com/new-endpoint";
    const scope = nock(API_HOST)
      .get(`${WEBHOOKS_PATH}/${updated.id}`)
      .reply(200, updated)
      .patch(`${WEBHOOKS_PATH}/${updated.id}`, {
        url: newUrl,
        events: updated.events,
        sources: updated.sources,
      })
      .reply(200, { ...updated, url: newUrl });

    await invoke(updateWebhook, {
      connection: apiKeyConnection,
      listId: LIST_ID,
      webhookId: updated.id,
      webhookUrl: newUrl,
      webhookEvents: updated.events,
      webhookSources: updated.sources,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("deleteWebhook deletes the webhook and returns the success record", async () => {
    const scope = nock(API_HOST)
      .delete(`${WEBHOOKS_PATH}/${webhook.id}`)
      .reply(204);

    const { result } = await invoke(deleteWebhook, {
      connection: apiKeyConnection,
      listId: LIST_ID,
      webhookId: webhook.id,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(deleteWebhookExamplePayload);
  });
});
