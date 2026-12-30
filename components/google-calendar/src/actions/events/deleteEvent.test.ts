import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  connection,
  ENCODED_FREE_TEXT_ID,
  EVENT_ID,
  expectedEmptyOutput,
  expectNoRequestConfig,
  FREE_TEXT_ID,
  JSON_HEADERS,
  notFoundError,
} from "../../testHelpers";
import { deleteEvent } from "./deleteEvent";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const path = `/calendar/v3/calendars/${CALENDAR_ID}/events/${EVENT_ID}`;

describe("deleteEvent", () => {
  test("deletes the event and returns the empty response without the request config", async () => {
    const scope = apiScope()
      .delete(path)
      .query({ sendUpdates: "all" })
      .reply(204);

    const { result } = await invoke(deleteEvent, {
      connection,
      calendarId: CALENDAR_ID,
      eventId: EVENT_ID,
      sendUpdates: "all",
    });

    expect(result.data).toEqual(expectedEmptyOutput(`${path}?sendUpdates=all`));
    expectNoRequestConfig(result);
    expect(scope.isDone()).toBe(true);
  });

  test("sends no query when Send Updates is omitted and encodes free-text IDs", async () => {
    const scope = apiScope()
      .delete(
        `/calendar/v3/calendars/${ENCODED_FREE_TEXT_ID}/events/${ENCODED_FREE_TEXT_ID}`
      )
      .query((query) => Object.keys(query).length === 0)
      .reply(204);

    await invoke(deleteEvent, {
      connection,
      calendarId: FREE_TEXT_ID,
      eventId: FREE_TEXT_ID,
      sendUpdates: undefined,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("rejects when the event does not exist", async () => {
    apiScope().delete(path).reply(404, notFoundError, JSON_HEADERS);

    await expect(
      invoke(deleteEvent, {
        connection,
        calendarId: CALENDAR_ID,
        eventId: EVENT_ID,
        sendUpdates: undefined,
      })
    ).rejects.toThrow("Not Found");
  });
});
