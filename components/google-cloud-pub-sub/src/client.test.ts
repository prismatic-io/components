import { generateKeyPairSync } from "node:crypto";
import { createConnection } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { createClient, getAccessToken, getGoogleAuth } from "./client";
import { googleConnection, googlePrivateKeyConnection } from "./connections";

const unknownConnection = {
  ...createConnection(
    googleConnection,
    { clientId: "client-id", clientSecret: "client-secret" },
    { access_token: "test-token" },
  ),
  key: "somethingElse",
};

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

describe("client", () => {
  test("createClient rejects an unknown connection type", () => {
    expect(() => createClient(unknownConnection)).toThrow(
      "Unknown Connection type provided: somethingElse.",
    );
  });

  test("getGoogleAuth rejects an unknown connection type", () => {
    expect(() => getGoogleAuth(unknownConnection)).toThrow(
      "Unknown Connection type provided: somethingElse.",
    );
  });
});

describe("getAccessToken", () => {
  afterEach(() => nock.cleanAll());

  test("returns the OAuth connection's access token as text without a network call", async () => {
    const connection = createConnection(
      googleConnection,
      { clientId: "client-id", clientSecret: "client-secret" },
      { access_token: "test-token" },
    );

    await expect(getAccessToken(connection)).resolves.toBe("test-token");
  });

  test("mints a token for the private key connection", async () => {
    const scope = nock("https://oauth2.googleapis.com").post("/token").reply(200, {
      access_token: "sa-token",
      expires_in: 3600,
      token_type: "Bearer",
    });

    await expect(getAccessToken(privateKeyConnection())).resolves.toBe("sa-token");
    expect(scope.isDone()).toBe(true);
  });

  test("rejects an unknown connection type before requesting a token", async () => {
    const scope = nock("https://oauth2.googleapis.com").post("/token").reply(200, {
      access_token: "sa-token",
    });

    await expect(getAccessToken(unknownConnection)).rejects.toThrow(
      "Unknown Connection type provided: somethingElse.",
    );
    expect(scope.isDone()).toBe(false);
  });
});
