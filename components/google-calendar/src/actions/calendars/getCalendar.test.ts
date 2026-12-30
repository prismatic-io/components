import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  calendarResource,
  connection,
  ENCODED_FREE_TEXT_ID,
  expectedOutput,
  expectNoRequestConfig,
  FREE_TEXT_ID,
  JSON_HEADERS,
  notFoundError,
} from "../../testHelpers";
import { getCalendar } from "./getCalendar";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

describe("getCalendar", () => {
  test("returns the calendar without the request config", async () => {
    const path = `/calendar/v3/calendars/${CALENDAR_ID}`;
    const scope = apiScope()
      .get(path)
      .reply(200, calendarResource, JSON_HEADERS);

    const { result } = await invoke(getCalendar, {
      connection,
      calendarId: CALENDAR_ID,
    });

    expect(result.data).toEqual(expectedOutput(calendarResource, path));
    expectNoRequestConfig(result);
    expect(scope.isDone()).toBe(true);
  });

  test("encodes a free-text calendar ID in the path", async () => {
    const scope = apiScope()
      .get(`/calendar/v3/calendars/${ENCODED_FREE_TEXT_ID}`)
      .reply(200, calendarResource, JSON_HEADERS);

    await invoke(getCalendar, { connection, calendarId: FREE_TEXT_ID });

    expect(scope.isDone()).toBe(true);
  });

  test("rejects when the calendar does not exist", async () => {
    apiScope()
      .get(`/calendar/v3/calendars/${CALENDAR_ID}`)
      .reply(404, notFoundError, JSON_HEADERS);

    await expect(
      invoke(getCalendar, { connection, calendarId: CALENDAR_ID })
    ).rejects.toThrow("Not Found");
  });
});
