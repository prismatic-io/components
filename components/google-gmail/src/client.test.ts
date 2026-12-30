import { createVerify } from "node:crypto";
import { util } from "@prismatic-io/spectral";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { createClient, createPubSubClient, getToken } from "./client";
import { listLabelsExamplePayload } from "./examplePayloads";
import {
  createServiceAccountConnection,
  GMAIL_HOST,
  OAUTH_ACCESS_TOKEN,
  oauthConnection,
  PUBSUB_HOST,
  SERVICE_ACCOUNT_ACCESS_TOKEN,
  SERVICE_ACCOUNT_SCOPES,
  TOKEN_HOST,
  tokenExchangeReply,
} from "./testHelpers";

const TOPIC_NAME = "projects/my-project/topics/my-topic";
const JWT_BEARER_GRANT = "urn:ietf:params:oauth:grant-type:jwt-bearer";

const decodeSegment = (segment: string) =>
  util.types.keyValPairListToObject<unknown>(
    Object.entries(util.types.toObject(Buffer.from(segment, "base64url").toString("utf8"))).map(
      ([key, value]) => ({ key, value }),
    ),
  );

const mockTokenExchange = () => {
  const assertions: string[] = [];
  const scope = nock(TOKEN_HOST)
    .post("/token", (body) => {
      assertions.push(util.types.toString(body.assertion));
      return body.grant_type === JWT_BEARER_GRANT;
    })
    .reply(200, tokenExchangeReply);
  return { assertions, scope };
};

describe("client", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  describe("createClient", () => {
    it("sends the OAuth 2.0 access token as a bearer token", async () => {
      const scope = nock(GMAIL_HOST)
        .get("/gmail/v1/users/me/labels")
        .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
        .reply(200, listLabelsExamplePayload.data);

      const client = await createClient(oauthConnection);
      const { data } = await client.users.labels.list({ userId: "me" });

      expect(data).toEqual(listLabelsExamplePayload.data);
      expect(scope.isDone()).toBe(true);
    });

    it("rejects an OAuth 2.0 connection with no access token", async () => {
      await expect(createClient({ ...oauthConnection, token: {} })).rejects.toThrow(
        "Did not receive a valid token.",
      );
    });

    it("exchanges a signed service account assertion for an access token", async () => {
      const { connection, publicKey } = createServiceAccountConnection();
      const { assertions, scope: tokenScope } = mockTokenExchange();
      const apiScope = nock(GMAIL_HOST)
        .get("/gmail/v1/users/me/labels")
        .matchHeader("authorization", `Bearer ${SERVICE_ACCOUNT_ACCESS_TOKEN}`)
        .reply(200, listLabelsExamplePayload.data);

      const client = await createClient(connection);
      const { data } = await client.users.labels.list({ userId: "me" });

      const [header, payload, signature] = assertions[0].split(".");
      expect(decodeSegment(header)).toEqual({ alg: "RS256" });
      expect(decodeSegment(payload)).toMatchObject({
        iss: "robot@project.iam.gserviceaccount.com",
        sub: "support@example.com",
        scope: SERVICE_ACCOUNT_SCOPES,
        aud: `${TOKEN_HOST}/token`,
      });
      expect(
        createVerify("RSA-SHA256")
          .update(`${header}.${payload}`)
          .verify(publicKey, signature, "base64url"),
      ).toBe(true);
      expect(data).toEqual(listLabelsExamplePayload.data);
      expect(tokenScope.isDone()).toBe(true);
      expect(apiScope.isDone()).toBe(true);
    });

    it("rejects an unknown connection", async () => {
      await expect(createClient({ ...oauthConnection, key: "unknown" })).rejects.toThrow(
        "Invalid connection key.",
      );
    });
  });

  describe("createPubSubClient", () => {
    it("sends the OAuth 2.0 access token as a bearer token", async () => {
      const scope = nock(PUBSUB_HOST)
        .put(`/v1/${TOPIC_NAME}`)
        .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
        .reply(200, { name: TOPIC_NAME });

      const client = await createPubSubClient(oauthConnection);
      const { data } = await client.projects.topics.create({ name: TOPIC_NAME });

      expect(data).toEqual({ name: TOPIC_NAME });
      expect(scope.isDone()).toBe(true);
    });

    it("exchanges a signed service account assertion for an access token", async () => {
      const { connection } = createServiceAccountConnection();
      const { assertions, scope: tokenScope } = mockTokenExchange();
      const apiScope = nock(PUBSUB_HOST)
        .put(`/v1/${TOPIC_NAME}`)
        .matchHeader("authorization", `Bearer ${SERVICE_ACCOUNT_ACCESS_TOKEN}`)
        .reply(200, { name: TOPIC_NAME });

      const client = await createPubSubClient(connection);
      await client.projects.topics.create({ name: TOPIC_NAME });

      expect(decodeSegment(assertions[0].split(".")[1])).toMatchObject({
        iss: "robot@project.iam.gserviceaccount.com",
        sub: "support@example.com",
        scope: SERVICE_ACCOUNT_SCOPES,
      });
      expect(tokenScope.isDone()).toBe(true);
      expect(apiScope.isDone()).toBe(true);
    });

    it("rejects an OAuth 2.0 connection with no access token", async () => {
      await expect(createPubSubClient({ ...oauthConnection, token: {} })).rejects.toThrow(
        "Did not receive a valid token.",
      );
    });

    it("rejects an unknown connection", async () => {
      await expect(createPubSubClient({ ...oauthConnection, key: "unknown" })).rejects.toThrow(
        "Invalid connection key.",
      );
    });
  });

  describe("getToken", () => {
    it("returns the OAuth 2.0 access token", async () => {
      await expect(getToken(oauthConnection)).resolves.toBe(OAUTH_ACCESS_TOKEN);
    });

    it("rejects an OAuth 2.0 connection with no access token", async () => {
      await expect(getToken({ ...oauthConnection, token: {} })).rejects.toThrow(
        "Did not receive a valid token.",
      );
    });

    it("returns the access token exchanged for a service account assertion", async () => {
      const { connection } = createServiceAccountConnection();
      const { scope } = mockTokenExchange();

      await expect(getToken(connection)).resolves.toBe(SERVICE_ACCOUNT_ACCESS_TOKEN);
      expect(scope.isDone()).toBe(true);
    });

    it("rejects an unknown connection", async () => {
      await expect(getToken({ ...oauthConnection, key: "unknown" })).rejects.toThrow(
        "Invalid connection key.",
      );
    });
  });
});
