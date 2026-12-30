import { invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  listLabelsExamplePayload,
  listMessagesExamplePayload,
  selectMessageExamplePayload,
} from "../examplePayloads";
import { GMAIL_HOST, OAUTH_ACCESS_TOKEN, oauthConnection } from "../testHelpers";
import { selectLabel } from "./selectLabel";
import { selectMessage } from "./selectMessage";

const MESSAGES_PATH = "/gmail/v1/users/me/messages";
const { nextPageToken: _, ...lastMessagesPage } = listMessagesExamplePayload.data;
const [listedMessage] = lastMessagesPage.messages;
const [expectedMessageElement] = selectMessageExamplePayload.result;

describe("dataSources", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  describe("selectLabel", () => {
    it("returns one element per label, keyed by label ID", async () => {
      nock(GMAIL_HOST)
        .get("/gmail/v1/users/me/labels")
        .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
        .reply(200, listLabelsExamplePayload.data);

      const { result } = await invokeDataSource(selectLabel, {
        connection: oauthConnection,
        userId: "me",
      });

      expect(result).toEqual(
        (listLabelsExamplePayload.data.labels || []).map(({ id, name }) => ({
          label: name,
          key: id,
        })),
      );
    });

    it("returns an empty list when the mailbox has no labels", async () => {
      nock(GMAIL_HOST).get("/gmail/v1/users/me/labels").reply(200, {});

      const { result } = await invokeDataSource(selectLabel, {
        connection: oauthConnection,
        userId: "me",
      });

      expect(result).toEqual([]);
    });
  });

  describe("selectMessage", () => {
    it("returns one element per message, labeled by its snippet", async () => {
      const scope = nock(GMAIL_HOST)
        .get(MESSAGES_PATH)
        .query({ q: "is:unread", maxResults: "500" })
        .reply(200, lastMessagesPage)
        .get(`${MESSAGES_PATH}/${listedMessage.id}`)
        .query({ format: "metadata" })
        .reply(200, { ...listedMessage, snippet: expectedMessageElement.label });

      const { result } = await invokeDataSource(selectMessage, {
        connection: oauthConnection,
        userId: "me",
        query: "is:unread",
      });

      expect(result).toEqual([expectedMessageElement]);
      expect(scope.isDone()).toBe(true);
    });

    it("returns an empty list when no message matches", async () => {
      nock(GMAIL_HOST)
        .get(MESSAGES_PATH)
        .query({ maxResults: "500" })
        .reply(200, { resultSizeEstimate: 0 });

      const { result } = await invokeDataSource(selectMessage, {
        connection: oauthConnection,
        userId: "me",
        query: undefined,
      });

      expect(result).toEqual([]);
    });
  });
});
