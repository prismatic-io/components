import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  connection,
  eventResource,
  JSON_HEADERS,
} from "../testHelpers";
import { listAllEvents } from "./listAllEvents";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const path = `/calendar/v3/calendars/${CALENDAR_ID}/events`;
const expiredSyncTokenError = {
  error: {
    code: 410,
    message: "Sync token is no longer valid, a full sync is required.",
    errors: [
      {
        domain: "calendar",
        reason: "fullSyncRequired",
        message: "Sync token is no longer valid, a full sync is required.",
      },
    ],
  },
};

describe("listAllEvents", () => {
  test("returns the events and the next sync token", async () => {
    const scope = apiScope()
      .get(path)
      .query({ maxResults: "250", syncToken: "exampleSyncToken" })
      .reply(
        200,
        { items: [eventResource], nextSyncToken: "nextSyncToken" },
        JSON_HEADERS
      );

    const response = await listAllEvents({
      googleConnection: connection,
      calendarId: CALENDAR_ID,
      syncToken: "exampleSyncToken",
      fetchAll: true,
    });

    expect(response.data).toEqual({
      items: [eventResource],
      nextSyncToken: "nextSyncToken",
    });
    expect(scope.isDone()).toBe(true);
  });

  test("rejects with the response status the triggers read when the sync token expired", async () => {
    apiScope()
      .get(path)
      .query(true)
      .reply(410, expiredSyncTokenError, JSON_HEADERS);

    await expect(
      listAllEvents({
        googleConnection: connection,
        calendarId: CALENDAR_ID,
        syncToken: "expiredSyncToken",
        fetchAll: true,
      })
    ).rejects.toMatchObject({
      message: "Sync token is no longer valid, a full sync is required.",
      response: { status: 410 },
    });
  });
});
