import type { Agent } from "node:https";
import { ConnectionError } from "@prismatic-io/spectral";
import { createConnection } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient, createRawRequestClient } from "./client";
import { ciscoCatalystCenterBasicAuth } from "./connections/ciscoCatalystCenterBasicAuth";
import {
  AUTH_TOKEN_HEADER,
  AUTH_TOKEN_PATH,
  INTENT_API_BASE,
} from "./constants";
import { nextBaseUrl, TEST_PASSWORD, TEST_USERNAME } from "./testHelpers";

const BASIC_AUTH = `Basic ${Buffer.from(`${TEST_USERNAME}:${TEST_PASSWORD}`).toString("base64")}`;

const direct = (fields: Record<string, unknown>) =>
  createConnection(ciscoCatalystCenterBasicAuth, {
    username: TEST_USERNAME,
    password: TEST_PASSWORD,
    ...fields,
  });

describe("createClient address resolution", () => {
  afterEach(() => nock.cleanAll());

  test("exchanges Basic credentials for a session token and forwards it", async () => {
    const baseUrl = nextBaseUrl();
    const scope = nock(baseUrl)
      .post(AUTH_TOKEN_PATH)
      .matchHeader("authorization", BASIC_AUTH)
      .reply(200, { Token: "issued-token" });
    scope
      .get(`${INTENT_API_BASE}/network-device/count`)
      .matchHeader(AUTH_TOKEN_HEADER, "issued-token")
      .reply(200, { response: 1 });

    const client = await createClient(direct({ baseUrl }));
    const { data } = await client.get(
      `${INTENT_API_BASE}/network-device/count`,
    );

    expect(data).toEqual({ response: 1 });
    expect(scope.isDone()).toBe(true);
  });

  test("strips a trailing slash from the base URL", async () => {
    const baseUrl = nextBaseUrl();
    const scope = nock(baseUrl)
      .post(AUTH_TOKEN_PATH)
      .reply(200, { Token: "issued-token" });

    const client = await createClient(direct({ baseUrl: `${baseUrl}///` }));

    expect(client.defaults.baseURL).toBe(baseUrl);
    expect(scope.isDone()).toBe(true);
  });
});

describe("createClient on-prem tunnel", () => {
  afterEach(() => nock.cleanAll());

  let applianceCounter = 0;

  const nextAppliance = () => {
    applianceCounter += 1;
    const hostname = `catalyst-${applianceCounter}-${Date.now()}.example.com`;
    return { hostname, url: `https://${hostname}` };
  };

  const tunneled = (applianceUrl: string, fields: Record<string, unknown>) =>
    direct({ baseUrl: applianceUrl, ...fields });

  test("sends every request to the tunnel, carrying the appliance's Host header", async () => {
    const appliance = nextAppliance();
    const host = `tunnel-${Date.now()}.agent.internal`;
    const scope = nock(`https://${host}:9443`)
      .post(AUTH_TOKEN_PATH)
      .matchHeader("host", appliance.hostname)
      .matchHeader("authorization", BASIC_AUTH)
      .reply(200, { Token: "tunnel-token" });
    scope
      .get(`${INTENT_API_BASE}/network-device/count`)
      .matchHeader("host", appliance.hostname)
      .matchHeader(AUTH_TOKEN_HEADER, "tunnel-token")
      .reply(200, { response: 2 });

    const client = await createClient(
      tunneled(appliance.url, { host, port: "9443" }),
    );
    const { data } = await client.get(
      `${INTENT_API_BASE}/network-device/count`,
    );

    expect(client.defaults.baseURL).toBe(`https://${host}:9443`);
    expect(data).toEqual({ response: 2 });
    expect(scope.isDone()).toBe(true);
  });

  test("defaults the tunnel port to the Base URL scheme's port", async () => {
    const host = `tunnel-default-${Date.now()}.agent.internal`;
    const scope = nock(`https://${host}:443`)
      .post(AUTH_TOKEN_PATH)
      .reply(200, { Token: "tunnel-token" });

    const client = await createClient(tunneled(nextAppliance().url, { host }));

    expect(client.defaults.baseURL).toBe(`https://${host}:443`);
    expect(scope.isDone()).toBe(true);
  });

  test("validates the appliance's certificate identity, not the tunnel's", async () => {
    const host = `tunnel-tls-${Date.now()}.agent.internal`;
    nock(`https://${host}:9443`)
      .post(AUTH_TOKEN_PATH)
      .reply(200, { Token: "tunnel-token" });

    const appliance = nextAppliance();
    const client = await createClient(
      tunneled(appliance.url, { host, port: "9443" }),
    );
    const agent = client.defaults.httpsAgent as Agent;

    expect(agent.options.servername).toBe(appliance.hostname);
    expect(agent.options.rejectUnauthorized).toBe(true);
  });

  test("still honors Ignore SSL Errors through the tunnel", async () => {
    const host = `tunnel-insecure-${Date.now()}.agent.internal`;
    nock(`https://${host}:9443`)
      .post(AUTH_TOKEN_PATH)
      .reply(200, { Token: "tunnel-token" });

    const client = await createClient(
      tunneled(nextAppliance().url, {
        host,
        port: "9443",
        ignoreSslErrors: true,
      }),
    );
    const agent = client.defaults.httpsAgent as Agent;

    expect(agent.options.rejectUnauthorized).toBe(false);
  });

  test("reuses the appliance's token whether it is reached directly or through the tunnel", async () => {
    const appliance = nextAppliance();
    const host = `tunnel-shared-${Date.now()}.agent.internal`;
    const scope = nock(appliance.url)
      .post(AUTH_TOKEN_PATH)
      .reply(200, { Token: "shared-token" });

    const viaDirect = await createClient(direct({ baseUrl: appliance.url }));
    const viaTunnel = await createClient(
      tunneled(appliance.url, { host, port: "9443" }),
    );

    expect(viaDirect.defaults.headers[AUTH_TOKEN_HEADER]).toBe("shared-token");
    expect(viaTunnel.defaults.headers[AUTH_TOKEN_HEADER]).toBe("shared-token");
    expect(scope.isDone()).toBe(true);
  });

  test("connects directly, with no custom agent, when the agent leaves host empty", async () => {
    const baseUrl = nextBaseUrl();
    const scope = nock(baseUrl)
      .post(AUTH_TOKEN_PATH)
      .reply(200, { Token: "issued-token" });

    const client = await createClient(direct({ baseUrl, host: "", port: "" }));

    expect(client.defaults.baseURL).toBe(baseUrl);
    expect(client.defaults.httpsAgent).toBeUndefined();
    expect(scope.isDone()).toBe(true);
  });
});

describe("createClient validation", () => {
  afterEach(() => nock.cleanAll());

  test("throws a connection error when no address is configured", async () => {
    await expect(createClient(direct({}))).rejects.toThrow(ConnectionError);
  });

  test("rejects a connection of an unexpected type before any request", async () => {
    const foreign = {
      ...direct({ baseUrl: nextBaseUrl() }),
      key: "someOtherConnection",
    };
    await expect(createClient(foreign)).rejects.toThrow(
      "Received unexpected connection type: someOtherConnection",
    );
  });

  test("requires the Base URL even when the agent supplies a tunnel host", async () => {
    await expect(
      createClient(direct({ host: "tunnel.agent.internal", port: "9443" })),
    ).rejects.toThrow(ConnectionError);
  });

  test("throws a connection error when the username is missing", async () => {
    await expect(
      createClient(
        createConnection(ciscoCatalystCenterBasicAuth, {
          baseUrl: nextBaseUrl(),
          username: "",
          password: TEST_PASSWORD,
        }),
      ),
    ).rejects.toThrow(ConnectionError);
  });

  test("throws a connection error when the appliance returns no token", async () => {
    const baseUrl = nextBaseUrl();
    nock(baseUrl).post(AUTH_TOKEN_PATH).reply(200, {});

    await expect(createClient(direct({ baseUrl }))).rejects.toThrow(
      ConnectionError,
    );
  });

  test("surfaces a rejected credential exchange", async () => {
    const baseUrl = nextBaseUrl();
    nock(baseUrl).post(AUTH_TOKEN_PATH).reply(401, { message: "unauthorized" });

    await expect(createClient(direct({ baseUrl }))).rejects.toThrow();
  });
});

describe("createClient token cache", () => {
  afterEach(() => nock.cleanAll());

  test("reuses a cached token for the same address and credentials", async () => {
    const baseUrl = nextBaseUrl();
    const scope = nock(baseUrl)
      .post(AUTH_TOKEN_PATH)
      .reply(200, { Token: "cached-token" });

    const first = await createClient(direct({ baseUrl }));
    const second = await createClient(direct({ baseUrl }));

    expect(first.defaults.headers[AUTH_TOKEN_HEADER]).toBe("cached-token");
    expect(second.defaults.headers[AUTH_TOKEN_HEADER]).toBe("cached-token");
    expect(scope.isDone()).toBe(true);
  });

  test("re-authenticates when the password changes", async () => {
    const baseUrl = nextBaseUrl();
    const scope = nock(baseUrl)
      .post(AUTH_TOKEN_PATH)
      .reply(200, { Token: "old-token" });
    scope.post(AUTH_TOKEN_PATH).reply(200, { Token: "new-token" });

    const before = await createClient(direct({ baseUrl }));
    const after = await createClient(
      createConnection(ciscoCatalystCenterBasicAuth, {
        baseUrl,
        username: TEST_USERNAME,
        password: "rotated-password",
      }),
    );

    expect(before.defaults.headers[AUTH_TOKEN_HEADER]).toBe("old-token");
    expect(after.defaults.headers[AUTH_TOKEN_HEADER]).toBe("new-token");
    expect(scope.isDone()).toBe(true);
  });
});

describe("createRawRequestClient", () => {
  afterEach(() => nock.cleanAll());

  test("keeps the TLS agent, the list serializer and the session headers", async () => {
    const baseUrl = nextBaseUrl();
    nock(baseUrl).post(AUTH_TOKEN_PATH).reply(200, { Token: "raw-token" });

    const { client, authHeaders } = await createRawRequestClient(
      direct({ baseUrl, ignoreSslErrors: true }),
      { timeout: 0 },
    );

    expect(
      (client.defaults.httpsAgent as Agent).options.rejectUnauthorized,
    ).toBe(false);
    expect(client.defaults.paramsSerializer).toEqual({ indexes: null });
    expect(authHeaders).toEqual({ [AUTH_TOKEN_HEADER]: "raw-token" });
    expect(client.defaults.headers["Content-Type"]).toBeUndefined();
  });
});

describe("createClient request hygiene", () => {
  afterEach(() => {
    nock.cleanAll();
    vi.restoreAllMocks();
  });

  test("never writes the session token to the debug log", async () => {
    const baseUrl = nextBaseUrl();
    const scope = nock(baseUrl)
      .post(AUTH_TOKEN_PATH)
      .reply(200, { Token: "debug-secret-token" });
    scope
      .get(`${INTENT_API_BASE}/network-device/count`)
      .reply(200, { response: 1 });
    const log = vi.spyOn(console, "log").mockImplementation(() => undefined);

    const client = await createClient(direct({ baseUrl }), true);
    await client.get(`${INTENT_API_BASE}/network-device/count`);

    expect(log).toHaveBeenCalled();
    const logged = JSON.stringify(log.mock.calls);
    expect(logged).not.toContain("debug-secret-token");
    expect(scope.isDone()).toBe(true);
  });

  test("repeats an array query parameter rather than bracketing its key", async () => {
    const baseUrl = nextBaseUrl();
    const scope = nock(baseUrl)
      .post(AUTH_TOKEN_PATH)
      .reply(200, { Token: "issued-token" });
    let requestedPath = "";
    scope
      .get((path) =>
        path.startsWith(`${INTENT_API_BASE}/template-programmer/template`),
      )
      .reply(200, function () {
        requestedPath = this.req.path;
        return [];
      });

    const client = await createClient(direct({ baseUrl }));
    await client.get(`${INTENT_API_BASE}/template-programmer/template`, {
      params: { projectNames: ["Onboarding", "Campus"] },
    });

    expect(requestedPath).toContain(
      "projectNames=Onboarding&projectNames=Campus",
    );
    expect(requestedPath).not.toContain("%5B%5D");
  });
});
