import { invokeTrigger, loggerMock } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  getCurrentUserExamplePayload,
  getEventHistoryExamplePayload,
  listMessagesExamplePayload,
  pollChangesTriggerExamplePayload,
} from "../examplePayloads";
import {
  GMAIL_HOST,
  googleErrorReply,
  INBOUND_MESSAGE_EML,
  MAILPARSER_3_5_0_INBOUND_MESSAGE,
  oauthConnection,
  toBase64Url,
} from "../testHelpers";
import type { PollChangesTriggerState } from "../types";
import { pollChangesTrigger } from "./pollChangesTrigger";

const STALE_HISTORY_ID = "1";
const HISTORY_PATH = "/gmail/v1/users/me/history";
const MESSAGES_PATH = "/gmail/v1/users/me/messages";
const PROFILE_PATH = "/gmail/v1/users/me/profile";
const { nextPageToken: _, ...historyPage } = getEventHistoryExamplePayload.data;
const [{ id: messageId }] = historyPage.history[0].messages;

const triggerUnderTest = {
  perform: pollChangesTrigger.perform,
} as unknown as Parameters<typeof invokeTrigger>[0];

const createContext = (state: PollChangesTriggerState) => {
  const store = { state };
  const context = {
    logger: loggerMock(),
    polling: {
      getState: () => store.state,
      setState: (next: PollChangesTriggerState) => {
        store.state = next;
      },
    },
  };
  return { context, store };
};

const params = {
  connection: oauthConnection,
  lookBackDate: "",
  userId: "me",
  labelId: undefined,
  getMessageDetails: false,
};

const mockHistory = (startHistoryId: string) =>
  nock(GMAIL_HOST).get(HISTORY_PATH).query({ startHistoryId, maxResults: "500" });

describe("pollChangesTrigger", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  it("returns the history since the stored history ID and stores the new one", async () => {
    const scope = mockHistory(historyPage.history[0].id).reply(200, historyPage);
    const { context, store } = createContext({
      historyId: historyPage.history[0].id,
      lastPolledAt: undefined,
    });

    const { result } = await invokeTrigger(triggerUnderTest, context, undefined, params);

    expect(result).toMatchObject({
      polledNoChanges: false,
      payload: { body: { data: historyPage } },
    });
    expect(store.state.historyId).toBe(historyPage.historyId);
    expect(scope.isDone()).toBe(true);
  });

  it("reports no changes when the history is empty", async () => {
    mockHistory(historyPage.historyId).reply(200, { historyId: historyPage.historyId });
    const { context, store } = createContext({
      historyId: historyPage.historyId,
      lastPolledAt: undefined,
    });

    const { result } = await invokeTrigger(triggerUnderTest, context, undefined, params);

    expect(result).toMatchObject({ polledNoChanges: true });
    expect(store.state.historyId).toBe(historyPage.historyId);
  });

  it("starts from a new history ID when Gmail answers 404 for the stored one", async () => {
    const staleScope = mockHistory(STALE_HISTORY_ID).reply(404, googleErrorReply(404, "NOT_FOUND"));
    nock(GMAIL_HOST)
      .get(PROFILE_PATH)
      .reply(200, { ...getCurrentUserExamplePayload.data, historyId: historyPage.history[0].id });
    const freshScope = mockHistory(historyPage.history[0].id).reply(200, historyPage);
    const { context, store } = createContext({
      historyId: STALE_HISTORY_ID,
      lastPolledAt: undefined,
    });

    const { result } = await invokeTrigger(triggerUnderTest, context, undefined, params);

    expect(result).toMatchObject({
      polledNoChanges: false,
      payload: { body: { data: historyPage } },
    });
    expect(store.state.historyId).toBe(historyPage.historyId);
    expect(staleScope.isDone()).toBe(true);
    expect(freshScope.isDone()).toBe(true);
  });

  it("rejects with the status code on any other Gmail error", async () => {
    mockHistory(STALE_HISTORY_ID).reply(403, googleErrorReply(403, "PERMISSION_DENIED"));
    const { context } = createContext({ historyId: STALE_HISTORY_ID, lastPolledAt: undefined });

    await expect(invokeTrigger(triggerUnderTest, context, undefined, params)).rejects.toMatchObject(
      { code: 403 },
    );
  });

  it("adds the parsed message to each history message when details are requested", async () => {
    mockHistory(historyPage.history[0].id).reply(200, {
      history: [historyPage.history[0]],
      historyId: historyPage.historyId,
    });
    nock(GMAIL_HOST)
      .get(`${MESSAGES_PATH}/${messageId}`)
      .query({ format: "raw" })
      .reply(200, { id: messageId, raw: toBase64Url(INBOUND_MESSAGE_EML) });
    const { context } = createContext({
      historyId: historyPage.history[0].id,
      lastPolledAt: undefined,
    });

    const { result } = await invokeTrigger(triggerUnderTest, context, undefined, {
      ...params,
      getMessageDetails: true,
    });

    expect(result?.payload.body.data).toMatchObject({
      history: [
        {
          id: historyPage.history[0].id,
          messages: [{ id: messageId, message: MAILPARSER_3_5_0_INBOUND_MESSAGE }],
        },
      ],
    });
  });

  it("declares opt-in batching with a resolver", () => {
    expect(pollChangesTrigger.triggerResolverSupport).toBe("valid");
    expect(pollChangesTrigger.batchConfig).toEqual({ batchSize: 50 });
    expect(pollChangesTrigger.triggerResolver?.resolveItems).toBeInstanceOf(Function);
  });

  it("resolves a realistic poll payload into one updated item per history record that only names its messages", () => {
    const { payload } = pollChangesTriggerExamplePayload;

    const items = pollChangesTrigger.triggerResolver?.resolveItems?.({} as never, { payload });

    expect(items).toEqual(
      payload.body.data.history.map((record) => ({ changeType: "updated", record })),
    );
  });

  it("starts the next poll from the stored history ID and does not re-emit", async () => {
    const firstPoll = mockHistory(historyPage.history[0].id).reply(200, historyPage);
    const secondPoll = mockHistory(historyPage.historyId).reply(200, {
      historyId: historyPage.historyId,
    });
    const { context, store } = createContext({
      historyId: historyPage.history[0].id,
      lastPolledAt: undefined,
    });

    const first = await invokeTrigger(triggerUnderTest, context, undefined, params);
    const second = await invokeTrigger(triggerUnderTest, context, undefined, params);

    expect(first.result).toMatchObject({ polledNoChanges: false });
    expect(second.result).toMatchObject({
      polledNoChanges: true,
      payload: { body: { data: { history: [], historyId: historyPage.historyId } } },
    });
    expect(store.state.historyId).toBe(historyPage.historyId);
    expect(firstPoll.isDone()).toBe(true);
    expect(secondPoll.isDone()).toBe(true);
  });

  it("starts an empty mailbox from the profile history ID on the first poll", async () => {
    const profileScope = nock(GMAIL_HOST)
      .get(PROFILE_PATH)
      .reply(200, { emailAddress: "example@gmail.com", historyId: "500", messagesTotal: 0 });
    const historyScope = mockHistory("500").reply(200, { historyId: "500" });
    const { context, store } = createContext({ historyId: undefined, lastPolledAt: undefined });

    const { result } = await invokeTrigger(triggerUnderTest, context, undefined, params);

    expect(result).toMatchObject({ polledNoChanges: true });
    expect(store.state.historyId).toBe("500");
    expect(profileScope.isDone()).toBe(true);
    expect(historyScope.isDone()).toBe(true);
  });

  describe("Look-back Date seed", () => {
    const LOOK_BACK_DATE = "2026-01-01";
    const BASELINE_HISTORY_ID = "9876543212";
    const SEED_QUERY = `after:${new Date(LOOK_BACK_DATE).getTime() / 1000}`;
    const { nextPageToken: _token, ...seedPage } = listMessagesExamplePayload.data;
    const seedMessages = seedPage.messages as { id: string; threadId: string }[];

    const mockSeed = (seedReply: object, labelQuery: Record<string, string> = {}) => {
      const order: string[] = [];
      const scope = nock(GMAIL_HOST)
        .get(PROFILE_PATH)
        .reply(200, () => {
          order.push("baseline profile");
          return { ...getCurrentUserExamplePayload.data, historyId: BASELINE_HISTORY_ID };
        })
        .get(MESSAGES_PATH)
        .query({ q: SEED_QUERY, maxResults: "500", ...labelQuery })
        .reply(200, () => {
          order.push("seed list");
          return seedReply;
        });
      return { order, scope };
    };

    it("emits the listed messages wrapped as history and stores the baseline history ID", async () => {
      const { scope } = mockSeed(seedPage);
      const { context, store } = createContext({ historyId: undefined, lastPolledAt: undefined });

      const { result } = await invokeTrigger(triggerUnderTest, context, undefined, {
        ...params,
        lookBackDate: LOOK_BACK_DATE,
      });

      expect(result).toMatchObject({
        polledNoChanges: false,
        payload: {
          body: {
            data: {
              history: seedMessages.map((message) => ({ id: message.id, messages: [message] })),
              historyId: BASELINE_HISTORY_ID,
            },
          },
        },
      });
      expect(store.state.historyId).toBe(BASELINE_HISTORY_ID);
      expect(scope.isDone()).toBe(true);
    });

    it("captures the baseline history ID before listing the seed", async () => {
      const { order } = mockSeed(seedPage);
      const { context } = createContext({ historyId: undefined, lastPolledAt: undefined });

      await invokeTrigger(triggerUnderTest, context, undefined, {
        ...params,
        lookBackDate: LOOK_BACK_DATE,
      });

      expect(order).toEqual(["baseline profile", "seed list"]);
    });

    it("filters the seed by label ID through labelIds, not the search text", async () => {
      const { scope } = mockSeed(seedPage, { labelIds: "Label_4127" });
      const { context } = createContext({ historyId: undefined, lastPolledAt: undefined });

      await invokeTrigger(triggerUnderTest, context, undefined, {
        ...params,
        lookBackDate: LOOK_BACK_DATE,
        labelId: "Label_4127",
      });

      expect(scope.isDone()).toBe(true);
    });

    it("keeps the listed fields and adds the parsed message when details are requested", async () => {
      const [first] = seedMessages;
      const metadata = { ...first, labelIds: ["INBOX"], snippet: "Example email body" };
      mockSeed({ messages: [first] });
      nock(GMAIL_HOST)
        .get(`${MESSAGES_PATH}/${first.id}`)
        .query({ format: "metadata" })
        .reply(200, metadata)
        .get(`${MESSAGES_PATH}/${first.id}`)
        .query({ format: "raw" })
        .reply(200, { id: first.id, raw: toBase64Url(INBOUND_MESSAGE_EML) });
      const { context } = createContext({ historyId: undefined, lastPolledAt: undefined });

      const { result } = await invokeTrigger(triggerUnderTest, context, undefined, {
        ...params,
        lookBackDate: LOOK_BACK_DATE,
        getMessageDetails: true,
      });

      expect(result?.payload.body.data).toMatchObject({
        history: [
          {
            id: first.id,
            messages: [{ ...metadata, message: MAILPARSER_3_5_0_INBOUND_MESSAGE }],
          },
        ],
      });
    });

    it("reports no changes and still stores the baseline when the seed is empty", async () => {
      mockSeed({ resultSizeEstimate: 0 });
      const { context, store } = createContext({ historyId: undefined, lastPolledAt: undefined });

      const { result } = await invokeTrigger(triggerUnderTest, context, undefined, {
        ...params,
        lookBackDate: LOOK_BACK_DATE,
      });

      expect(result).toMatchObject({
        polledNoChanges: true,
        payload: { body: { data: { history: [], historyId: BASELINE_HISTORY_ID } } },
      });
      expect(store.state.historyId).toBe(BASELINE_HISTORY_ID);
    });
  });
});
