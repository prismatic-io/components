import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  connection,
  ENCODED_FREE_TEXT_ID,
  EVENT_ID,
  eventResource,
  expectedOutput,
  expectNoRequestConfig,
  FREE_TEXT_ID,
  JSON_HEADERS,
  notFoundError,
} from "../../testHelpers";
import { getEvent } from "./getEvent";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const path = `/calendar/v3/calendars/${CALENDAR_ID}/events/${EVENT_ID}`;
const params = { connection, calendarId: CALENDAR_ID, eventId: EVENT_ID };

describe("getEvent", () => {
  test("returns the event without the request config", async () => {
    const scope = apiScope().get(path).reply(200, eventResource, JSON_HEADERS);

    const { result } = await invoke(getEvent, params);

    expect(result.data).toEqual(expectedOutput(eventResource, path));
    expectNoRequestConfig(result);
    expect(scope.isDone()).toBe(true);
  });

  test("encodes free-text IDs in the path", async () => {
    const scope = apiScope()
      .get(
        `/calendar/v3/calendars/${ENCODED_FREE_TEXT_ID}/events/${ENCODED_FREE_TEXT_ID}`
      )
      .reply(200, eventResource, JSON_HEADERS);

    await invoke(getEvent, {
      connection,
      calendarId: FREE_TEXT_ID,
      eventId: FREE_TEXT_ID,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("rejects when the event does not exist", async () => {
    apiScope().get(path).reply(404, notFoundError, JSON_HEADERS);

    await expect(invoke(getEvent, params)).rejects.toThrow("Not Found");
  });
});
