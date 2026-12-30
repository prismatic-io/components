import { util } from "@prismatic-io/spectral";
import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  listMessagesExamplePayload,
  sendMessageExamplePayload,
  trashMessageByIdExamplePayload,
  unTrashMessageByIdExamplePayload,
  updateLabelsExamplePayload,
} from "../../examplePayloads";
import {
  GMAIL_HOST,
  googleErrorReply,
  INBOUND_MESSAGE_EML,
  MAILPARSER_3_5_0_INBOUND_MESSAGE,
  minimalSendMessageInputs,
  NODEMAILER_6_7_8_FULL_MIME,
  NODEMAILER_6_7_8_MINIMAL_MIME,
  OAUTH_ACCESS_TOKEN,
  oauthConnection,
  sendMessageInputs,
  splitMime,
  toBase64Url,
} from "../../testHelpers";
import messages from ".";

const SEND_PATH = "/gmail/v1/users/me/messages/send";
const MESSAGE_ID = "18c2f4b3e8a9d7f6";
const MESSAGE_PATH = `/gmail/v1/users/me/messages/${MESSAGE_ID}`;
const FREE_TEXT_ID = "O'Brien #1?";
const ENCODED_ID = "O%27Brien%20%231%3F";

const mockSend = () => {
  const rawMessages: string[] = [];
  const scope = nock(GMAIL_HOST)
    .post(SEND_PATH, (body) => {
      rawMessages.push(util.types.toString(body.raw));
      return true;
    })
    .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
    .reply(200, sendMessageExamplePayload.data);
  return { rawMessages, scope };
};

const decodeRawMessage = (raw: string) => Buffer.from(raw, "base64url").toString("latin1");

describe("messages", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  describe("sendMessage", () => {
    it("builds the same MIME message nodemailer 6.7.8 built for the same inputs", async () => {
      const { rawMessages, scope } = mockSend();

      const { result } = await invoke(messages.sendMessage, {
        connection: oauthConnection,
        ...sendMessageInputs,
      });

      expect(splitMime(decodeRawMessage(rawMessages[0]))).toEqual(
        splitMime(NODEMAILER_6_7_8_FULL_MIME),
      );
      expect(result.data).toEqual(sendMessageExamplePayload.data);
      expect(scope.isDone()).toBe(true);
    });

    it("sends the message as unpadded base64url", async () => {
      const { rawMessages } = mockSend();

      await invoke(messages.sendMessage, { connection: oauthConnection, ...sendMessageInputs });

      expect(rawMessages[0]).toMatch(/^[A-Za-z0-9_-]+$/);
    });

    it("keeps the Bcc header and names every attachment", async () => {
      const { rawMessages } = mockSend();

      await invoke(messages.sendMessage, { connection: oauthConnection, ...sendMessageInputs });

      const mime = decodeRawMessage(rawMessages[0]);
      expect(mime).toContain("Bcc: bcc@example.com, hidden@example.com\r\n");
      expect(mime).toContain("Content-Disposition: attachment; filename=report.pdf\r\n");
      expect(mime).toContain("Content-Disposition: attachment; filename=notes.txt\r\n");
      expect(mime).toContain("filename*0*=utf-8''r%C3%A9sum%C3%A9%20final.csv\r\n");
      expect(mime).toContain("\r\n\r\nJVBERgD//hCA\r\n");
    });

    it("leaves out the headers and parts of omitted optional inputs", async () => {
      const { rawMessages, scope } = mockSend();

      await invoke(messages.sendMessage, {
        connection: oauthConnection,
        ...minimalSendMessageInputs,
      });

      const mime = decodeRawMessage(rawMessages[0]);
      expect(splitMime(mime)).toEqual(splitMime(NODEMAILER_6_7_8_MINIMAL_MIME));
      expect(mime).not.toMatch(/^(From|Cc|Bcc):/m);
      expect(mime).not.toContain("multipart/");
      expect(scope.isDone()).toBe(true);
    });

    it("rejects when Gmail refuses the message", async () => {
      nock(GMAIL_HOST).post(SEND_PATH).reply(400, googleErrorReply(400, "INVALID_ARGUMENT"));

      await expect(
        invoke(messages.sendMessage, { connection: oauthConnection, ...sendMessageInputs }),
      ).rejects.toMatchObject({ code: 400 });
    });
  });

  describe("getMessageById", () => {
    it("returns the message parsed as mailparser 3.5.0 parsed it", async () => {
      const scope = nock(GMAIL_HOST)
        .get(MESSAGE_PATH)
        .query({ format: "raw" })
        .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
        .reply(200, {
          ...sendMessageExamplePayload.data,
          snippet: "Example email body",
          raw: toBase64Url(INBOUND_MESSAGE_EML),
        });

      const { result } = await invoke(messages.getMessageById, {
        connection: oauthConnection,
        messageId: MESSAGE_ID,
        userId: "me",
      });

      expect(result.data).toEqual({
        ...sendMessageExamplePayload.data,
        message: MAILPARSER_3_5_0_INBOUND_MESSAGE,
      });
      expect(scope.isDone()).toBe(true);
    });

    it("rejects with the status code when the message does not exist", async () => {
      nock(GMAIL_HOST)
        .get(MESSAGE_PATH)
        .query({ format: "raw" })
        .reply(404, googleErrorReply(404, "NOT_FOUND"));

      await expect(
        invoke(messages.getMessageById, {
          connection: oauthConnection,
          messageId: MESSAGE_ID,
          userId: "me",
        }),
      ).rejects.toMatchObject({ code: 404 });
    });
  });

  it("encodes a free-text message ID in the getMessageById path", async () => {
    const scope = nock(GMAIL_HOST)
      .get(`/gmail/v1/users/me/messages/${ENCODED_ID}`)
      .query({ format: "raw" })
      .reply(200, { ...sendMessageExamplePayload.data, raw: toBase64Url(INBOUND_MESSAGE_EML) });

    await invoke(messages.getMessageById, {
      connection: oauthConnection,
      messageId: FREE_TEXT_ID,
      userId: "me",
    });

    expect(scope.isDone()).toBe(true);
  });

  describe("listMessages", () => {
    const listParams = {
      connection: oauthConnection,
      userId: "me",
      pageToken: undefined,
      fetchAll: false,
      query: undefined,
      maxResults: undefined,
      labelIds: [],
      addMetadata: false,
    };

    it("sends the query, labels, page size and page token and returns the page", async () => {
      const scope = nock(GMAIL_HOST)
        .get("/gmail/v1/users/me/messages")
        .query({
          q: "from:ada@example.com",
          pageToken: "page-2",
          labelIds: ["INBOX", "UNREAD"],
          maxResults: "10",
        })
        .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
        .reply(200, listMessagesExamplePayload.data);

      const { result } = await invoke(messages.listMessages, {
        ...listParams,
        query: "from:ada@example.com",
        pageToken: "page-2",
        labelIds: ["INBOX", "UNREAD"],
        maxResults: 10,
      });

      expect(result.data).toEqual(listMessagesExamplePayload.data);
      expect(scope.isDone()).toBe(true);
    });

    it("sends no query parameters when every optional input is omitted", async () => {
      const scope = nock(GMAIL_HOST)
        .get("/gmail/v1/users/me/messages")
        .query({})
        .reply(200, listMessagesExamplePayload.data);

      await invoke(messages.listMessages, listParams);

      expect(scope.isDone()).toBe(true);
    });

    it("rejects with the status code when Gmail refuses the request", async () => {
      nock(GMAIL_HOST)
        .get("/gmail/v1/users/me/messages")
        .query(true)
        .reply(400, googleErrorReply(400, "INVALID_ARGUMENT"));

      await expect(invoke(messages.listMessages, listParams)).rejects.toMatchObject({ code: 400 });
    });
  });

  describe("trashMessageById", () => {
    it("trashes the message and returns it", async () => {
      const scope = nock(GMAIL_HOST)
        .post(`${MESSAGE_PATH}/trash`)
        .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
        .reply(200, trashMessageByIdExamplePayload.data);

      const { result } = await invoke(messages.trashMessageById, {
        connection: oauthConnection,
        messageId: MESSAGE_ID,
        userId: "me",
      });

      expect(result.data).toEqual(trashMessageByIdExamplePayload.data);
      expect(scope.isDone()).toBe(true);
    });

    it("encodes a free-text message ID in the path", async () => {
      const scope = nock(GMAIL_HOST)
        .post(`/gmail/v1/users/me/messages/${ENCODED_ID}/trash`)
        .reply(200, trashMessageByIdExamplePayload.data);

      await invoke(messages.trashMessageById, {
        connection: oauthConnection,
        messageId: FREE_TEXT_ID,
        userId: "me",
      });

      expect(scope.isDone()).toBe(true);
    });

    it("rejects with the status code when the message does not exist", async () => {
      nock(GMAIL_HOST).post(`${MESSAGE_PATH}/trash`).reply(404, googleErrorReply(404, "NOT_FOUND"));

      await expect(
        invoke(messages.trashMessageById, {
          connection: oauthConnection,
          messageId: MESSAGE_ID,
          userId: "me",
        }),
      ).rejects.toMatchObject({ code: 404 });
    });
  });

  describe("unTrashMessageById", () => {
    it("removes the message from the trash and returns it", async () => {
      const scope = nock(GMAIL_HOST)
        .post(`${MESSAGE_PATH}/untrash`)
        .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
        .reply(200, unTrashMessageByIdExamplePayload.data);

      const { result } = await invoke(messages.unTrashMessageById, {
        connection: oauthConnection,
        messageId: MESSAGE_ID,
        userId: "me",
      });

      expect(result.data).toEqual(unTrashMessageByIdExamplePayload.data);
      expect(scope.isDone()).toBe(true);
    });

    it("encodes a free-text message ID in the path", async () => {
      const scope = nock(GMAIL_HOST)
        .post(`/gmail/v1/users/me/messages/${ENCODED_ID}/untrash`)
        .reply(200, unTrashMessageByIdExamplePayload.data);

      await invoke(messages.unTrashMessageById, {
        connection: oauthConnection,
        messageId: FREE_TEXT_ID,
        userId: "me",
      });

      expect(scope.isDone()).toBe(true);
    });

    it("rejects with the status code when the message does not exist", async () => {
      nock(GMAIL_HOST)
        .post(`${MESSAGE_PATH}/untrash`)
        .reply(404, googleErrorReply(404, "NOT_FOUND"));

      await expect(
        invoke(messages.unTrashMessageById, {
          connection: oauthConnection,
          messageId: MESSAGE_ID,
          userId: "me",
        }),
      ).rejects.toMatchObject({ code: 404 });
    });
  });

  describe("updateLabels", () => {
    it("sends the labels to add and remove and returns the message", async () => {
      const scope = nock(GMAIL_HOST)
        .post(`${MESSAGE_PATH}/modify`, {
          addLabelIds: ["IMPORTANT", "STARRED"],
          removeLabelIds: ["UNREAD"],
        })
        .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
        .reply(200, updateLabelsExamplePayload.data);

      const { result } = await invoke(messages.updateLabels, {
        connection: oauthConnection,
        messageId: MESSAGE_ID,
        userId: "me",
        addLabels: ["IMPORTANT", "STARRED"],
        removeLabels: ["UNREAD"],
      });

      expect(result.data).toEqual(updateLabelsExamplePayload.data);
      expect(scope.isDone()).toBe(true);
    });

    it("sends empty label lists when both optional lists are omitted", async () => {
      const bodies: unknown[] = [];
      const scope = nock(GMAIL_HOST)
        .post(`${MESSAGE_PATH}/modify`, (body) => {
          bodies.push(body);
          return true;
        })
        .reply(200, updateLabelsExamplePayload.data);

      await invoke(messages.updateLabels, {
        connection: oauthConnection,
        messageId: MESSAGE_ID,
        userId: "me",
        addLabels: [],
        removeLabels: [],
      });

      expect(bodies).toEqual([{ addLabelIds: [], removeLabelIds: [] }]);
      expect(scope.isDone()).toBe(true);
    });

    it("encodes a free-text message ID in the path", async () => {
      const scope = nock(GMAIL_HOST)
        .post(`/gmail/v1/users/me/messages/${ENCODED_ID}/modify`)
        .reply(200, updateLabelsExamplePayload.data);

      await invoke(messages.updateLabels, {
        connection: oauthConnection,
        messageId: FREE_TEXT_ID,
        userId: "me",
        addLabels: ["IMPORTANT"],
        removeLabels: [],
      });

      expect(scope.isDone()).toBe(true);
    });

    it("rejects with the status code when a label does not exist", async () => {
      nock(GMAIL_HOST)
        .post(`${MESSAGE_PATH}/modify`)
        .reply(400, googleErrorReply(400, "INVALID_ARGUMENT"));

      await expect(
        invoke(messages.updateLabels, {
          connection: oauthConnection,
          messageId: MESSAGE_ID,
          userId: "me",
          addLabels: ["Label_missing"],
          removeLabels: [],
        }),
      ).rejects.toMatchObject({ code: 400 });
    });
  });
});
