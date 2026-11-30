import nock from "nock";
import type { Connection } from "@prismatic-io/spectral";
import { createClient } from "./client";
import { getWebhookExamplePayload } from "./examplePayloads";
import {
  API_HOST,
  METADATA_HOST,
  SECRETS,
  apiKeyConnection,
  captureConsoleLog,
  oauthConnection,
} from "./testHelpers";

const WEBHOOK_PATH = "/3.0/lists/list123/webhooks/f4c8b5d2e3";

describe("createClient debug logging", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test.each<[string, Connection]>([
    ["API key", apiKeyConnection],
    ["OAuth", oauthConnection],
  ])("logs the request without the %s credential when debug is on", async (_name, connection) => {
    nock(METADATA_HOST).get("/oauth2/metadata").reply(200, { dc: "us1" });
    nock(API_HOST).get(WEBHOOK_PATH).reply(200, getWebhookExamplePayload.data);

    const log = captureConsoleLog();
    try {
      const client = await createClient(connection, true);
      const { data } = await client.get("/lists/list123/webhooks/f4c8b5d2e3");
      expect(data).toEqual(getWebhookExamplePayload.data);
    } finally {
      log.restore();
    }

    expect(log.lines.length).toBeGreaterThan(0);
    for (const secret of SECRETS) {
      expect(log.lines.join("\n")).not.toContain(secret);
    }
  });

  test("logs nothing when debug is off", async () => {
    nock(API_HOST).get(WEBHOOK_PATH).reply(200, getWebhookExamplePayload.data);

    const log = captureConsoleLog();
    try {
      const client = await createClient(apiKeyConnection, false);
      await client.get("/lists/list123/webhooks/f4c8b5d2e3");
    } finally {
      log.restore();
    }

    expect(log.lines).toEqual([]);
  });
});
