import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  connection,
  ENCODED_FREE_TEXT_ID,
  expectedEmptyOutput,
  expectNoRequestConfig,
  FREE_TEXT_ID,
  JSON_HEADERS,
  notFoundError,
} from "../../testHelpers";
import { deleteCalendar } from "./deleteCalendar";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

describe("deleteCalendar", () => {
  test("removes the calendar and returns the empty response without the request config", async () => {
    const path = `/calendar/v3/users/me/calendarList/${CALENDAR_ID}`;
    const scope = apiScope().delete(path).reply(204);

    const { result } = await invoke(deleteCalendar, {
      connection,
      calendarId: CALENDAR_ID,
    });

    expect(result.data).toEqual(expectedEmptyOutput(path));
    expectNoRequestConfig(result);
    expect(scope.isDone()).toBe(true);
  });

  test("encodes a free-text calendar ID in the path", async () => {
    const scope = apiScope()
      .delete(`/calendar/v3/users/me/calendarList/${ENCODED_FREE_TEXT_ID}`)
      .reply(204);

    await invoke(deleteCalendar, { connection, calendarId: FREE_TEXT_ID });

    expect(scope.isDone()).toBe(true);
  });

  test("rejects when the calendar does not exist", async () => {
    apiScope()
      .delete(`/calendar/v3/users/me/calendarList/${CALENDAR_ID}`)
      .reply(404, notFoundError, JSON_HEADERS);

    await expect(
      invoke(deleteCalendar, { connection, calendarId: CALENDAR_ID })
    ).rejects.toThrow("Not Found");
  });
});
