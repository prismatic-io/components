import { action, ConnectionError, connection, input } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { getConnectionDetails, getMsBusinessCentralClient, validateConnection } from "./client";
import { businessCentralConnection, businessClientCredentials } from "./connections";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";

const anotherComponentsConnection = connection({
  key: "anotherApiKey",
  display: { label: "Another API Key", description: "A connection from another component." },
  inputs: {},
});

const authorizationCode = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);
const clientCredentials = createConnection(
  businessClientCredentials,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const listCompaniesThroughClient = action({
  display: { label: "List Companies Through Client", description: "Calls the shared client." },
  inputs: { connection: input({ label: "Connection", type: "connection", required: true }) },
  perform: async (context, params) => {
    const client = getMsBusinessCentralClient(params.connection, context);
    const { data } = await client.get("/companies");
    return { data };
  },
});

describe("validateConnection", () => {
  test("accepts both Business Central connections", () => {
    expect(() => validateConnection(authorizationCode)).not.toThrow();
    expect(() => validateConnection(clientCredentials)).not.toThrow();
  });

  test("throws a ConnectionError for a connection that is not a Business Central one", () => {
    const foreign = createConnection(anotherComponentsConnection, {});

    expect(() => validateConnection(foreign)).toThrow(ConnectionError);
    expect(() => validateConnection(foreign)).toThrow(
      "Received unexpected connection type: anotherApiKey. Please provide a valid Microsoft Business Central Connection.",
    );
  });
});

describe("getMsBusinessCentralClient", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("sends requests to the Web API URL under /api/v2.0 with the bearer token", async () => {
    const scope = nock(HOST)
      .get(`${ENVIRONMENT_PATH}/api/v2.0/companies`)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, { value: [] });

    const { result } = await invoke(listCompaniesThroughClient, { connection: authorizationCode });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: { value: [] } });
  });
});

describe("getConnectionDetails", () => {
  test("sends the bearer token and asks for a connection of its own on every request", () => {
    expect(getConnectionDetails(clientCredentials).headers).toEqual({
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      Connection: "close",
    });
  });
});
