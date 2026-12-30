import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { getEventHistoryExamplePayload } from "../../examplePayloads";
import {
  GMAIL_HOST,
  googleErrorReply,
  OAUTH_ACCESS_TOKEN,
  oauthConnection,
} from "../../testHelpers";
import { getEventHistory } from "./getEventHistory";

const HISTORY_PATH = "/gmail/v1/users/me/history";
const START_HISTORY_ID = "9876543209";

const historyParams = {
  connection: oauthConnection,
  userId: "me",
  historyId: START_HISTORY_ID,
  pageToken: undefined,
  fetchAll: false,
  maxResults: undefined,
};

describe("getEventHistory", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  it("returns the history page since the start history ID", async () => {
    const scope = nock(GMAIL_HOST)
      .get(HISTORY_PATH)
      .query({ startHistoryId: START_HISTORY_ID, pageToken: "page-2", maxResults: "25" })
      .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
      .reply(200, getEventHistoryExamplePayload.data);

    const { result } = await invoke(getEventHistory, {
      ...historyParams,
      pageToken: "page-2",
      maxResults: 25,
    });

    expect(result.data).toEqual(getEventHistoryExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  it("sends only the start history ID when every optional input is omitted", async () => {
    const scope = nock(GMAIL_HOST)
      .get(HISTORY_PATH)
      .query({ startHistoryId: START_HISTORY_ID })
      .reply(200, getEventHistoryExamplePayload.data);

    await invoke(getEventHistory, historyParams);

    expect(scope.isDone()).toBe(true);
  });

  it("rejects with the status code when the start history ID has expired", async () => {
    nock(GMAIL_HOST).get(HISTORY_PATH).query(true).reply(404, googleErrorReply(404, "NOT_FOUND"));

    await expect(invoke(getEventHistory, historyParams)).rejects.toMatchObject({ code: 404 });
  });
});
