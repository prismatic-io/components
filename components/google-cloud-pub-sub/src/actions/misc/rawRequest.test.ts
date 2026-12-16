import { generateKeyPairSync } from "node:crypto";
import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { googleConnection, googlePrivateKeyConnection } from "../../connections";
import { PUBSUB_BASE_URL } from "../../constants";
import { rawRequestExamplePayload } from "../../examplePayloads";
import { rawRequest } from "./rawRequest";

const PATH = "/v1/projects/p/topics/order-events";

const requestInputs = {
  version: "v1",
  url: "/projects/p/topics/order-events",
  method: "GET",
  data: undefined,
  formData: [],
  fileData: [],
  fileDataFileNames: undefined,
  queryParams: [],
  headers: [],
  responseType: "json" as const,
  timeout: 0,
  retryDelayMS: 0,
  retryAllErrors: false,
  maxRetries: 0,
  useExponentialBackoff: false,
};

const oauthConnection = () =>
  createConnection(
    googleConnection,
    { clientId: "client-id", clientSecret: "client-secret" },
    { access_token: "test-token" },
  );

const privateKeyConnection = () =>
  createConnection(googlePrivateKeyConnection, {
    clientEmail: "someone@example.com",
    privateKey: generateKeyPairSync("rsa", {
      modulusLength: 2048,
      privateKeyEncoding: { type: "pkcs8", format: "pem" },
      publicKeyEncoding: { type: "spki", format: "pem" },
    }).privateKey,
    projectId: "p",
    scopes: "https://www.googleapis.com/auth/pubsub",
  });

describe("rawRequest", () => {
  afterEach(() => nock.cleanAll());

  test("sends the OAuth connection's access token as the Bearer token", async () => {
    const scope = nock(PUBSUB_BASE_URL, {
      reqheaders: { authorization: "Bearer test-token" },
    })
      .get(PATH)
      .reply(200, rawRequestExamplePayload.data);

    const { result } = await invoke(rawRequest, {
      connection: oauthConnection(),
      ...requestInputs,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: rawRequestExamplePayload.data });
  });

  test("mints a private key token and sends it as the Bearer token", async () => {
    const tokenScope = nock("https://oauth2.googleapis.com").post("/token").reply(200, {
      access_token: "sa-token",
      expires_in: 3600,
      token_type: "Bearer",
    });
    const scope = nock(PUBSUB_BASE_URL, {
      reqheaders: { authorization: "Bearer sa-token" },
    })
      .get(PATH)
      .reply(200, rawRequestExamplePayload.data);

    const { result } = await invoke(rawRequest, {
      connection: privateKeyConnection(),
      ...requestInputs,
    });

    expect(tokenScope.isDone()).toBe(true);
    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: rawRequestExamplePayload.data });
  });

  test("rejects an OAuth connection without an access token before any request", async () => {
    const scope = nock(PUBSUB_BASE_URL).get(PATH).reply(200, rawRequestExamplePayload.data);

    await expect(
      invoke(rawRequest, {
        connection: createConnection(googleConnection, {
          clientId: "client-id",
          clientSecret: "client-secret",
        }),
        ...requestInputs,
      }),
    ).rejects.toThrow("did not find valid access token");
    expect(scope.isDone()).toBe(false);
  });
});
