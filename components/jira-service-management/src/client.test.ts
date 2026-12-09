import { createConnection } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { createClient, createOpsManagementClient } from "./client";
import { jsmBasic } from "./connections/jsmBasic";
import { jsmOAuth2 } from "./connections/jsmOAuth2";
import { jsmOpsGenieKey } from "./connections/jsmOpsGenieKey";
import {
  listOpsAlertsExamplePayload,
  listRequestsExamplePayload,
} from "./examplePayloads";
import type { AccessibleResource } from "./types";

const CLOUD_ID = "11111111-2222-3333-4444-555555555555";
const SITE_HOST = "jsm.example.com";
const ACCESS_TOKEN = "test-access-token";
const USERNAME = "user@example.com";
const API_TOKEN = "test-token";
const BASIC_HEADER = `Basic ${Buffer.from(`${USERNAME}:${API_TOKEN}`).toString("base64")}`;

const accessibleResources: AccessibleResource[] = [
  { id: CLOUD_ID, name: "example", url: "https://example.atlassian.net" },
];

const basicConnection = createConnection(jsmBasic, {
  username: USERNAME,
  password: API_TOKEN,
  host: `https://${SITE_HOST}`,
});

beforeAll(() => {
  nock.disableNetConnect();
});

afterEach(() => {
  nock.cleanAll();
});

afterAll(() => {
  nock.enableNetConnect();
});

describe("createClient", () => {
  test("OAuth 2.0 sends requests to the first accessible site with the bearer token", async () => {
    const scope = nock("https://api.atlassian.com")
      .matchHeader("authorization", `Bearer ${ACCESS_TOKEN}`)
      .get("/oauth/token/accessible-resources")
      .reply(200, accessibleResources)
      .get(`/ex/jira/${CLOUD_ID}/rest/servicedeskapi/request`)
      .reply(200, listRequestsExamplePayload.data);
    const connection = createConnection(
      jsmOAuth2,
      {},
      { access_token: ACCESS_TOKEN },
    );

    const { client, baseUrl } = await createClient(connection, false);
    const { data } = await client.get("/request");

    expect(baseUrl).toBe(
      `https://api.atlassian.com/ex/jira/${CLOUD_ID}/rest/servicedeskapi`,
    );
    expect(data).toEqual(listRequestsExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("Basic auth sends requests to the connection host with the basic header", async () => {
    const scope = nock(`https://${SITE_HOST}`)
      .matchHeader("authorization", BASIC_HEADER)
      .get("/rest/servicedeskapi/request")
      .reply(200, listRequestsExamplePayload.data);

    const { client, baseUrl } = await createClient(basicConnection, false);
    const { data } = await client.get("/request");

    expect(baseUrl).toBe(`https://${SITE_HOST}/rest/servicedeskapi`);
    expect(data).toEqual(listRequestsExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("sends the experimental API header when asked to", async () => {
    const scope = nock(`https://${SITE_HOST}`)
      .matchHeader("x-experimentalapi", "opt-in")
      .get("/rest/servicedeskapi/request")
      .reply(200, listRequestsExamplePayload.data);

    const { client } = await createClient(basicConnection, false, true);
    await client.get("/request");

    expect(scope.isDone()).toBe(true);
  });

  test("rejects a connection type the ServiceDesk API does not accept", async () => {
    const connection = createConnection(jsmOpsGenieKey, {
      apiKey: "test-genie-key",
    });

    await expect(createClient(connection, false)).rejects.toThrow(
      `Unsupported connection type: ${jsmOpsGenieKey.key}`,
    );
  });
});

describe("createOpsManagementClient", () => {
  test("OAuth 2.0 sends requests to the site-scoped Ops URL with the bearer token", async () => {
    const scope = nock("https://api.atlassian.com")
      .matchHeader("authorization", `Bearer ${ACCESS_TOKEN}`)
      .get("/oauth/token/accessible-resources")
      .reply(200, accessibleResources)
      .get(`/ex/jira/${CLOUD_ID}/jsm/ops/api/v1/alerts`)
      .reply(200, listOpsAlertsExamplePayload.data);
    const connection = createConnection(
      jsmOAuth2,
      {},
      { access_token: ACCESS_TOKEN },
    );

    const { client, baseUrl } = await createOpsManagementClient(
      connection,
      false,
    );
    const { data } = await client.get("/v1/alerts");

    expect(baseUrl).toBe(
      `https://api.atlassian.com/ex/jira/${CLOUD_ID}/jsm/ops/api`,
    );
    expect(data).toEqual(listOpsAlertsExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("Basic auth sends requests to the cloud-scoped Ops URL with the basic header", async () => {
    const siteScope = nock(`https://${SITE_HOST}`)
      .matchHeader("authorization", BASIC_HEADER)
      .get("/_edge/tenant_info")
      .reply(200, { cloudId: CLOUD_ID });
    const opsScope = nock("https://api.atlassian.com")
      .matchHeader("authorization", BASIC_HEADER)
      .get(`/jsm/ops/api/${CLOUD_ID}/v1/alerts`)
      .reply(200, listOpsAlertsExamplePayload.data);

    const { client, baseUrl } = await createOpsManagementClient(
      basicConnection,
      false,
    );
    const { data } = await client.get("/v1/alerts");

    expect(baseUrl).toBe(`https://api.atlassian.com/jsm/ops/api/${CLOUD_ID}`);
    expect(data).toEqual(listOpsAlertsExamplePayload.data);
    expect(siteScope.isDone()).toBe(true);
    expect(opsScope.isDone()).toBe(true);
  });
});
