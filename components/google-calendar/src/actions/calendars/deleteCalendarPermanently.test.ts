import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { CALENDAR_DELETED_MESSAGE } from "../../constants";
import {
  apiScope,
  CALENDAR_ID,
  connection,
  ENCODED_FREE_TEXT_ID,
  FREE_TEXT_ID,
  JSON_HEADERS,
  notFoundError,
} from "../../testHelpers";
import { deleteCalendarPermanently } from "./deleteCalendarPermanently";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

describe("deleteCalendarPermanently", () => {
  test("deletes the calendar itself, not its calendar list entry", async () => {
    const scope = apiScope()
      .delete(`/calendar/v3/calendars/${CALENDAR_ID}`)
      .reply(204);

    const { result } = await invoke(deleteCalendarPermanently, {
      connection,
      calendarId: CALENDAR_ID,
    });

    expect(result.data).toEqual({
      success: true,
      id: CALENDAR_ID,
      message: CALENDAR_DELETED_MESSAGE,
    });
    expect(scope.isDone()).toBe(true);
  });

  test("encodes a free-text calendar ID in the path", async () => {
    const scope = apiScope()
      .delete(`/calendar/v3/calendars/${ENCODED_FREE_TEXT_ID}`)
      .reply(204);

    await invoke(deleteCalendarPermanently, {
      connection,
      calendarId: FREE_TEXT_ID,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("rejects when the calendar cannot be deleted", async () => {
    apiScope()
      .delete(`/calendar/v3/calendars/${CALENDAR_ID}`)
      .reply(404, notFoundError, JSON_HEADERS);

    await expect(
      invoke(deleteCalendarPermanently, { connection, calendarId: CALENDAR_ID })
    ).rejects.toThrow("Not Found");
  });
});
